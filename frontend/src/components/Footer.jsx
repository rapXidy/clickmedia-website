import { Link } from 'react-router-dom';
import en from '../content/en.js';

export default function Footer({ showIconCredit = false }) {
  const f = en.footer, c = en.contact;
  const { iconCredit } = en.services;
  return (
    <footer className="site-footer">
      <div className="wrap cols">
        <div>
          <p className="wordmark"><span className="rec" aria-hidden="true" />{en.brand}</p>
          <p className="muted">{f.text}</p>
        </div>
        <div>
          <h2>{f.links}</h2>
          <ul>{en.nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2>{f.contact}</h2>
          <ul>
            {c.offices.map((o) => <li key={o.phone}><a href={`tel:${o.phone}`}>{o.label}</a> <span className="muted">{o.city}</span></li>)}
            <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap sub">
        <p>
          {f.rights}
          {showIconCredit && (
            <><br /><a href={iconCredit.href}>{iconCredit.label}</a></>
          )}
        </p>
        <ul className="social">{en.social.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
      </div>
    </footer>
  );
}
