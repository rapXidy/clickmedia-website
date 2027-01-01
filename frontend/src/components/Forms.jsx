import { useState } from 'react';
import { postJson, ApiError } from '../api/client.js';
import en from '../content/en.js';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Shared submit logic: client-side validation first, then API, with field and form-level errors.
function useSubmit(path, validate, onDone) {
  const [state, setState] = useState({ status: 'idle', error: '', fields: {} });
  const submit = async (e, values) => {
    e.preventDefault();
    const fields = validate(values);
    if (Object.keys(fields).length) return setState({ status: 'error', error: '', fields });
    setState({ status: 'sending', error: '', fields: {} });
    try {
      await postJson(path, values);
      setState({ status: 'success', error: '', fields: {} });
      onDone?.();
    } catch (err) {
      const msg = err instanceof ApiError && err.message !== 'network' ? err.message : en.contact.networkError;
      setState({ status: 'error', error: msg, fields: err.fields ?? {} });
    }
  };
  return [state, submit];
}

export function ContactForm() {
  const t = en.contact;
  const empty = { name: '', email: '', phone: '', service: '', message: '', website: '' };
  const [v, setV] = useState(empty);
  const validate = (x) => {
    const f = {};
    if (x.name.trim().length < 2) f.name = 'Enter your name.';
    if (!emailOk(x.email)) f.email = 'Enter a valid email address.';
    if (x.message.trim().length < 10) f.message = 'Tell us a little more (at least 10 characters).';
    return f;
  };
  const [s, submit] = useSubmit('/api/contact', validate, () => setV(empty));
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const field = (k, label, el) => (
    <div className="field">
      <label htmlFor={k}>{label}</label>
      {el}
      {s.fields[k] && <p className="err" id={`${k}-err`}>{s.fields[k]}</p>}
    </div>
  );
  const aria = (k) => ({ id: k, value: v[k], onChange: set(k), 'aria-invalid': Boolean(s.fields[k]), 'aria-describedby': s.fields[k] ? `${k}-err` : undefined });
  return (
    <form onSubmit={(e) => submit(e, v)} noValidate>
      {field('name', t.fields.name, <input {...aria('name')} autoComplete="name" />)}
      {field('email', t.fields.email, <input type="email" {...aria('email')} autoComplete="email" />)}
      {field('phone', t.fields.phone, <input type="tel" {...aria('phone')} autoComplete="tel" />)}
      {field('service', t.fields.service, (
        <select {...aria('service')}>
          <option value="">{t.serviceDefault}</option>
          {en.services.items.map((i) => <option key={i.title}>{i.title}</option>)}
        </select>
      ))}
      {field('message', t.fields.message, <textarea rows="6" {...aria('message')} />)}
      <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={v.website} onChange={set('website')} name="website" />
      <button className="btn" disabled={s.status === 'sending'}>{s.status === 'sending' ? t.sending : t.send}</button>
      <div aria-live="polite">
        {s.status === 'success' && <p className="ok">{t.success}</p>}
        {s.error && <p className="err">{s.error}</p>}
      </div>
    </form>
  );
}

export function SubscribeForm() {
  const t = en.subscribe;
  const [email, setEmail] = useState('');
  const [s, submit] = useSubmit('/api/subscribe', (x) => (emailOk(x.email) ? {} : { email: 'Enter a valid email address.' }), () => setEmail(''));
  return (
    <form className="subscribe" onSubmit={(e) => submit(e, { email, website: '' })} noValidate>
      <label className="sr" htmlFor="sub-email">{t.placeholder}</label>
      <input id="sub-email" type="email" placeholder={t.placeholder} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={Boolean(s.fields.email)} />
      <button className="btn" disabled={s.status === 'sending'}>{s.status === 'sending' ? en.contact.sending : t.button}</button>
      <div aria-live="polite" className="msg">
        {s.status === 'success' && <p className="ok">{t.success}</p>}
        {s.fields.email && <p className="err">{s.fields.email}</p>}
        {s.error && <p className="err">{s.error}</p>}
      </div>
    </form>
  );
}
