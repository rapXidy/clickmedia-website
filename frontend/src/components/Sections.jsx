import { Link } from 'react-router-dom';
import SmartImage from './SmartImage.jsx';
import { SubscribeForm } from './Forms.jsx';
import en from '../content/en.js';

export function Hero() {
  const h = en.hero;
  return (
    <section className="hero">
      <SmartImage src={h.image} alt="" className="hero-img" />
      <div className="hero-bar top"><span className="rec" aria-hidden="true" /> REC</div>
      <div className="wrap hero-copy">
        <h1>{h.title}</h1>
        <p>{h.text}</p>
        <div className="actions">
          <Link className="btn" to="/about">{en.cta.about}</Link>
          <Link className="btn ghost" to="/contact">{en.cta.contact}</Link>
        </div>
      </div>
    </section>
  );
}

export function Intro() {
  return (
    <section className="wrap intro">
      <div><h2>{en.who.title}</h2><p>{en.who.text}</p></div>
      <div><h2>{en.productions.title}</h2><p>{en.productions.text}</p><Link className="link" to="/work">{en.cta.work}</Link></div>
    </section>
  );
}

export function About() {
  const a = en.about;
  return (
    <section className="wrap about">
      <div>
        <h2>{a.title}</h2>
        <p className="lead">{a.lead}</p>
        {a.text.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        <ul className="ticks">{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <div className="about-photo">
        <SmartImage src={a.image} alt={a.imageAlt} />
      </div>
    </section>
  );
}

export function ServicesGrid({ showIconCredit = true }) {
  const s = en.services;
  return (
    <section className="wrap">
      <h2>{s.title}</h2>
      <p className="lead">{s.text}</p>
      <div className="grid services">
        {s.items.map((i) => (
          <article key={i.title}>
            <SmartImage src={i.image} alt="" />
            <h3>{i.title}</h3>
            <p>{i.text}</p>
          </article>
        ))}
      </div>
      {showIconCredit && (
        <p className="muted"><a className="link" href={s.iconCredit.href}>{s.iconCredit.label}</a></p>
      )}
      <p className="help">{s.help} <Link className="link" to="/contact">{en.cta.contact}</Link></p>
    </section>
  );
}

export function Testimonial() {
  const t = en.testimonial;
  return (
    <section className="wrap testimonial">
      <SmartImage src={t.image} alt={t.name} />
      <figure>
        <blockquote>{t.quote}</blockquote>
        <figcaption><strong>{t.name}</strong>, {t.role}</figcaption>
      </figure>
    </section>
  );
}

export function Films({ preview = false }) {
  const w = en.work;
  const films = preview ? w.films.slice(0, 3) : w.films;
  return (
    <section className="wrap film-section" aria-labelledby="work-films">
      <h2 id="work-films">{w.filmsTitle}</h2>
      <p className="lead">{w.filmsText}</p>
      <ul className="films" role="list">
        {films.map(({ id, title, year, poster, embed }) => (
          <li key={id}>
            <a className="film-card" href={embed} aria-label={`${w.watch} ${title}`}>
              <div className="film-thumbnail">
                <SmartImage src={poster} alt="" className="film-poster" />
                <span className="film-play" aria-hidden="true" />
              </div>
              <div className="film-caption">
                <strong>{title}</strong>
                <time dateTime={String(year)}>{year}</time>
              </div>
            </a>
          </li>
        ))}
      </ul>
      {preview && (
        <div className="actions"><Link className="link" to="/work">{w.moreFilms}</Link></div>
      )}
    </section>
  );
}

export function Subscribe() {
  return (
    <section className="band">
      <div className="wrap">
        <h2>{en.subscribe.title}</h2>
        <p>{en.subscribe.text}</p>
        <SubscribeForm />
      </div>
    </section>
  );
}
