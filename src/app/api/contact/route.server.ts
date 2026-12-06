import { NextResponse } from 'next/server';
import { inquiry } from '../../../lib/inquiry';

const limits = new Map<string,{ hits:number; until:number }>();
const windowMs = 10 * 60 * 1000;
function allowedOrigin(request: Request) {
  const requestUrl = new URL(request.url);
  const host = request.headers.get('host') || requestUrl.host;
  return new URL(process.env.CONTACT_ALLOWED_ORIGIN || process.env.SITE_URL || (requestUrl.protocol + '//' + host)).origin;
}

export function OPTIONS(request: Request) {
  const origin = request.headers.get('origin');
  if (origin !== allowedOrigin(request)) return new Response(null, { status: 403 });
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    },
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin !== allowedOrigin(request)) return NextResponse.json({ code: 'origin' }, { status: 403 });
  const json = (status: number, code: string) => NextResponse.json({ code }, {
    status,
    headers: { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' },
  });
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json(415,'format');
  const ip = process.env.CONTACT_IP_HEADER ? request.headers.get(process.env.CONTACT_IP_HEADER)?.split(',')[0].trim() : undefined;
  const key = ip || 'shared';
  const now = Date.now();
  for (const [id, value] of limits) if (now >= value.until) limits.delete(id);
  const limit = limits.get(key) || { hits: 0, until: now + windowMs };
  if (limit.hits >= (ip ? 5 : 20) || limits.size >= 2000) return json(429,'rate');
  limit.hits++;
  limits.set(key,limit);
  const reader = request.body?.getReader();
  if (!reader) return json(400,'invalid');
  let size = 0;
  let body = '';
  const decoder = new TextDecoder();
  try {
    for (;;) {
      const { done,value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) { await reader.cancel(); return json(413,'size'); }
      body += decoder.decode(value,{ stream:true });
    }
    body += decoder.decode();
    const result = inquiry.safeParse(JSON.parse(body));
    if (!result.success) return json(400,'invalid');
    const {name,email,phone,message,website} = result.data;
    if (website) return json(200,'sent');
    const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env;
    if (!token || !chatId) return json(503,'unconfigured');

    const details = ['Portfolio project inquiry', 'Name: ' + name];
    if (email) details.push('Email: ' + email);
    if (phone) details.push('Phone: ' + phone);
    const delivery = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: [...details, '', message].join('\n'),
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!delivery.ok) {
      console.error('Telegram delivery rejected', { status: delivery.status });
      return json(502,'delivery');
    }
    const receipt: { ok?: boolean } | null = await delivery.json().catch(() => null);
    return receipt?.ok === true ? json(200,'sent') : json(502,'delivery');
  } catch (error) {
    if (error instanceof SyntaxError) return json(400,'invalid');
    console.error('Telegram delivery request failed', { name: error instanceof Error ? error.name : 'UnknownError' });
    return json(502,'delivery');
  }
}
