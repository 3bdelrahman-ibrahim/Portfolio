import { NextResponse } from 'next/server';
import { deliveryConfig, inquiry } from '../../../lib/inquiry';

const limits = new Map<string,{ hits:number; until:number }>();
const windowMs = 10 * 60 * 1000;
const json = (status: number, code: string) => NextResponse.json({code}, {status});

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const requestUrl = new URL(request.url);
  const host = request.headers.get('host') || requestUrl.host;
  const allowed = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : requestUrl.protocol + '//' + host;
  if (!origin || origin !== allowed) return json(403,'origin');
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
    const {name,email,company,message,website} = result.data;
    if (website) return json(200,'sent');
    const config = deliveryConfig();
    if (!config) return json(503,'unconfigured');
    const delivery = await fetch('https://api.resend.com/emails',{
      method:'POST',
      headers:{Authorization:'Bearer ' + config.key,'Content-Type':'application/json'},
      body:JSON.stringify({from:config.from,to:[config.to],reply_to:email,subject:'Portfolio project inquiry',text:[
        'Name: ' + name,'Email: ' + email,'Company: ' + company,'',message,
      ].join('\n')}),
      signal:AbortSignal.timeout(10000),
    });
    return delivery.ok ? json(200,'sent') : json(502,'delivery');
  } catch (error) {
    return error instanceof SyntaxError ? json(400,'invalid') : json(502,'delivery');
  }
}
