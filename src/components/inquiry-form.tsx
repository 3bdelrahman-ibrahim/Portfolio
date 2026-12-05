'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { inquiry } from '../lib/inquiry';
import { type Locale } from '../data/site';

export function InquiryForm({locale,enabled}: {locale:Locale; enabled:boolean}) {
  const ar = locale === 'ar';
  const l = (en:string, arabic:string) => ar ? arabic : en;
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [success,setSuccess] = useState(false);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = inquiry.safeParse(Object.fromEntries(new FormData(form)));
    setSuccess(false);
    if (!result.success) { setMessage(l('Check the required fields and enter a message.','تحقق من الحقول المطلوبة واكتب رسالتك.')); return; }
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(result.data)});
      if (response.status === 429) {setMessage(l('Too many attempts. Please try again in a few minutes.','محاولات كثيرة. يرجى المحاولة بعد بضع دقائق.')); return;}
      if (!response.ok) throw new Error('Delivery failed');
      setSuccess(true);
      setMessage(l('Your inquiry was sent. Thank you for getting in touch.','تم إرسال طلبك. شكرًا لتواصلك.'));
      form.reset();
    } catch {
      setMessage(l('Your inquiry could not be sent. Please try again or use the direct email link.','تعذّر إرسال طلبك. حاول مرة أخرى أو استخدم رابط البريد المباشر.'));
    } finally {setBusy(false);}
  }

  return <form className="inquiry" onSubmit={submit}>
    <div className="fields">
      <label>{l('Full name','الاسم الكامل')}<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
      <label>{l('Email address','البريد الإلكتروني')}<input type="email" name="email" autoComplete="email" required maxLength={254} dir="ltr"/></label>
      <label>{l('Company (optional)','الشركة (اختياري)')}<input name="company" autoComplete="organization" maxLength={120}/></label>
    </div>
    <label>{l('Send message','أرسل رسالة')}<textarea name="message" rows={6} maxLength={4000} required/></label>
    <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
    {!enabled && <p>{l('Use the direct email link to send your inquiry.','استخدم رابط البريد الإلكتروني المباشر لإرسال طلبك.')}</p>}
    <button className="button primary" disabled={busy || !enabled} type="submit"><Send size={16}/>{busy ? l('Sending…','جارٍ الإرسال…') : l('Send message','إرسال الرسالة')}</button>
    <p className={success ? 'success' : 'form-error'} role="status">{message}</p>
  </form>;
}
