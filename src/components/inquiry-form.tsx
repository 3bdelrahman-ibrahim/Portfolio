'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { inquiry, messageMaxLength } from '../lib/inquiry';
import { site, type Locale } from '../data/site';

export function InquiryForm({locale,endpoint}: {locale:Locale; endpoint?:string}) {
  const ar = locale === 'ar';
  const l = (en:string, arabic:string) => ar ? arabic : en;
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const confirmation = useRef<HTMLDialogElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = inquiry.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) { setMessage(l('Check the required fields and enter a message.','تحقق من الحقول المطلوبة واكتب رسالتك.')); return; }
    if (!endpoint) {
      const { name, email, phone, message } = result.data;
      const details = [l('Name', 'الاسم') + ': ' + name];
      if (email) details.push(l('Email', 'البريد الإلكتروني') + ': ' + email);
      if (phone) details.push(l('Phone', 'الهاتف') + ': ' + phone);
      const subject = l('Startup & product inquiry', 'استفسار عن شركة ناشئة أو منتج');
      const draft = [...details, '', message].join('\r\n');
      const query = new URLSearchParams({ subject, body: draft }).toString().replace(/\+/g, '%20');
      setMessage('');
      window.location.href = `mailto:${site.email}?${query}`;
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(result.data)});
      if (response.status === 429) {setMessage(l('Too many attempts. Please try again in a few minutes.','محاولات كثيرة. يرجى المحاولة بعد بضع دقائق.')); return;}
      if (!response.ok || (await response.json()).code !== 'sent') throw new Error('Delivery failed');
      form.reset();
      confirmation.current?.showModal();
    } catch {
      setMessage(l('Your inquiry could not be sent. Please try again.','تعذّر إرسال طلبك. حاول مرة أخرى.'));
    } finally {setBusy(false);}
  }

  return <>
    <form className="inquiry" onSubmit={submit}>
      <div className="fields">
        <label>{l('Full name','الاسم الكامل')}<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
        <label>{l('Email address (optional)','البريد الإلكتروني (اختياري)')}<input type="email" name="email" autoComplete="email" maxLength={254} dir="ltr"/></label>
        <label>{l('Phone (optional)','الهاتف (اختياري)')}<input type="tel" name="phone" autoComplete="tel" maxLength={40} dir="ltr"/></label>
      </div>
      <label>{l('Send message','أرسل رسالة')}<textarea name="message" rows={6} placeholder={l('What are you building, who is it for, and what help do you need?', 'ما الذي تبنيه، ولمن، وما الدعم الذي تحتاجه؟')} maxLength={messageMaxLength} required/></label>
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
      {!endpoint && <p>{l('Open a draft in your email app, or email me directly at','افتح مسودة في تطبيق البريد الإلكتروني، أو راسلني مباشرة على')} <a href={`mailto:${site.email}`} dir="ltr">{site.email}</a>.</p>}
      <button ref={submitButton} className="button primary" disabled={busy} type="submit"><Send size={16}/>{endpoint ? (busy ? l('Sending…','جارٍ الإرسال…') : l('Send message','إرسال الرسالة')) : l('Open email draft','افتح مسودة البريد')}</button>
      <p className="form-error" role="status">{message}</p>
    </form>
    <dialog
      ref={confirmation}
      className="inquiry-confirmation"
      aria-labelledby="inquiry-confirmation-title"
      aria-describedby="inquiry-confirmation-description"
      onClose={() => submitButton.current?.focus()}
    >
      <h2 id="inquiry-confirmation-title">{l('Message sent', 'تم إرسال الرسالة')}</h2>
      <p id="inquiry-confirmation-description">{l('Thank you for getting in touch.', 'شكرًا لتواصلك.')}</p>
      <form method="dialog">
        <button className="button primary" type="submit">{l('Done', 'تم')}</button>
      </form>
    </dialog>
  </>;
}
