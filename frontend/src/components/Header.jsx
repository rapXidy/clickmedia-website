import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import en from '../content/en.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="wordmark" onClick={() => setOpen(false)}>
          <span className="rec" aria-hidden="true" />{en.brand}
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          {en.nav.map((n) => (
            <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)}>{n.label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
