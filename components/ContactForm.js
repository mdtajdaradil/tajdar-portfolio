'use client';
import { useEffect, useRef, useState } from 'react';
const RC_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const SV = ['Full-time role', 'Contract role', 'Freelance project', 'Interview request', 'Other'];
const F = ({ k, l, err, ...r }) => <label>{l}<input name={k} aria-invalid={!!err[k]} {...r} /><span className="er" role="alert">{err[k]}</span></label>;
export default function ContactForm() {
  const [err, setErr] = useState({}), [st, setSt] = useState('idle'), [msg, setMsg] = useState('');
  const [tok, setTok] = useState(''), box = useRef(null), wid = useRef(null);
  useEffect(() => {
    if (!RC_KEY) return;
    function draw() {
      if (!box.current || wid.current !== null) return;
      wid.current = window.grecaptcha.render(box.current, {
        sitekey: RC_KEY, theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
        callback: setTok, 'expired-callback': () => setTok(''), 'error-callback': () => setTok(''),
      });
    }
    if (window.grecaptcha && window.grecaptcha.render) return draw();
    window.__rcReady = draw;
    if (!document.getElementById('rc-script')) {
      const s = document.createElement('script'); s.id = 'rc-script'; s.async = true; s.defer = true;
      s.src = 'https://www.google.com/recaptcha/api.js?onload=__rcReady&render=explicit'; document.head.appendChild(s);
    }
  }, []);
  const resetCaptcha = () => { setTok(''); try { window.grecaptcha.reset(wid.current); } catch (x) {} };
  async function go(e) {
    e.preventDefault(); const form = e.currentTarget; const d = Object.fromEntries(new FormData(form)); if (d.web) return;
    const er = {}; if (!d.n.trim()) er.n = 'Enter your name.'; if (!/^\S+@\S+\.\S+$/.test(d.e)) er.e = 'Enter a valid email address.'; if (!d.d.trim()) er.d = 'Add a short message or the job description.'; if (!tok) er.g = 'Please tick "I’m not a robot".';
    setErr(er); if (Object.keys(er).length) return;
    setSt('sending'); setMsg('');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, captcha: tok }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Could not send the message.');
      setSt('sent'); form.reset(); resetCaptcha();
    } catch (x) { setSt('error'); setMsg(x.message); resetCaptcha(); }
  }
  return (<form onSubmit={go} noValidate>
    <F err={err} k="n" l="Your name" autoComplete="name" /><F err={err} k="e" l="Work email" type="email" autoComplete="email" />
    <F err={err} k="c" l="Company (optional)" autoComplete="organization" /><F err={err} k="r" l="Role title (optional)" placeholder="e.g. Drupal Developer" />
    <label className="full">Type<select name="s" defaultValue={SV[0]}>{SV.map(x => <option key={x}>{x}</option>)}</select></label>
    <label className="full">Message or job description<textarea name="d" rows="5" aria-invalid={!!err.d} /><span className="er" role="alert">{err.d}</span></label>
    <div className="hpw" aria-hidden="true"><input name="web" tabIndex="-1" autoComplete="off" /></div>
    <div className="full"><div ref={box} style={{ minHeight: 78 }} /><span className="er" role="alert">{err.g}</span></div>
    <div className="full"><button className="btn p" type="submit" disabled={st === 'sending'}>{st === 'sending' ? 'Sending...' : 'Send message'}</button>
      {st === 'sent' && <p role="status" className="mu" style={{ marginTop: 12 }}>Thanks! Your message has been sent. I will reply within a day.</p>}
      {st === 'error' && <p role="alert" className="er" style={{ marginTop: 12 }}>{msg} You can also message me on WhatsApp.</p>}</div></form>);
}