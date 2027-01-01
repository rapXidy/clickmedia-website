import { useEffect, useRef, useState } from 'react';
import SmartImage from '../components/SmartImage.jsx';
import en from '../content/en.js';

export default function Gallery() {
  const g = en.gallery;
  const images = [
    ...en.work.items.map(({ image, title }) => ({ src: image, alt: title })),
    { src: en.about.image, alt: en.about.imageAlt },
  ];
  const [open, setOpen] = useState(null);
  const dlg = useRef(null);
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);
  return (
    <>
      <div className="page-title wrap"><h1>{g.title}</h1><p className="lead">{g.text}</p></div>
      <section className="wrap gallery-portfolio" aria-labelledby="gallery-films">
        <h2 id="gallery-films">{en.work.filmsTitle}</h2>
        <div className="gallery-portfolio-layout">
          <div>
            <SmartImage src={g.portfolio.cover} alt="" className="portfolio-cover" />
            <a className="link portfolio-link" href={g.portfolio.href}>{g.portfolio.link}</a>
          </div>
          <ul className="portfolio-films" role="list">
            {en.work.films.map(({ id, title, year, embed }) => (
              <li key={id}>
                <a className="link" href={embed}>
                  <span>{title}</span>
                  <time dateTime={String(year)}>{year}</time>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap" aria-labelledby="gallery-stills">
        <h2 id="gallery-stills">{g.stillsTitle}</h2>
        <div className="grid gallery">
          {images.map((im, i) => (
            <button key={im.src} onClick={() => setOpen(i)} aria-label={`${g.open} ${im.alt}`}>
              <SmartImage src={im.src} alt={im.alt} />
            </button>
          ))}
        </div>
      </section>
      <dialog ref={dlg} className="lightbox" onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && setOpen(null)}>
        {open !== null && <SmartImage src={images[open].src} alt={images[open].alt} />}
        <button className="btn" onClick={() => setOpen(null)}>{g.close}</button>
      </dialog>
    </>
  );
}
