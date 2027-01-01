import { ContactForm } from '../components/Forms.jsx';
import en from '../content/en.js';

export default function Contact() {
  const c = en.contact;
  return (
    <>
      <div className="page-title wrap"><h1>{c.title}</h1><p className="lead">{c.text}</p></div>
      <section className="wrap contact">
        <ContactForm />
        <aside>
          <h2>{c.owner}</h2>
          <p>{c.location}</p>
          <ul>
            {c.offices.map((o) => <li key={o.phone}><a href={`tel:${o.phone}`}>{o.label}</a> <span className="muted">{o.city}</span></li>)}
            <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
          </ul>
        </aside>
      </section>
    </>
  );
}
