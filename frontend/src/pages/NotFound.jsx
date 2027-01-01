import { Link } from 'react-router-dom';
import en from '../content/en.js';
export default function NotFound() {
  const t = en.errors;
  return (<section className="wrap notice"><h1>{t.notFoundTitle}</h1><p>{t.notFoundText}</p><Link className="btn" to="/">{t.home}</Link></section>);
}
