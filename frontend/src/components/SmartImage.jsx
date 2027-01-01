import { useState } from 'react';
import en from '../content/en.js';

// Image with lazy loading and a styled fallback if the remote file is unavailable.
export default function SmartImage({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return <div className={`img-fallback ${className}`} role="img" aria-label={alt || en.errors.imageFallback}><span>{alt || en.errors.imageFallback}</span></div>;
  }
  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} {...rest} />;
}
