import { Component } from 'react';
import en from '../content/en.js';

export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error, info) { console.error('UI error:', error, info.componentStack); }
  render() {
    if (!this.state.failed) return this.props.children;
    const t = en.errors;
    return (
      <section className="wrap notice" role="alert">
        <h1>{t.title}</h1>
        <p>{t.text}</p>
        <button className="btn" onClick={() => window.location.reload()}>{t.reload}</button>
      </section>
    );
  }
}
