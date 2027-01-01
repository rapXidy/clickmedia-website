import { Films, Subscribe } from '../components/Sections.jsx';
import en from '../content/en.js';

export default function Work() {
  return (
    <>
      <div className="page-title wrap"><h1>{en.work.title}</h1></div>
      <Films />
      <Subscribe />
    </>
  );
}
