import { About as AboutSection, Intro, Testimonial, Subscribe } from '../components/Sections.jsx';
import SmartImage from '../components/SmartImage.jsx';
import en from '../content/en.js';

export default function About() {
  return (
    <>
      <div className="page-title wrap"><h1>{en.about.title}</h1></div>
      <Intro /><AboutSection />
      <section className="wrap director">
        <SmartImage src="https://cdn.myportfolio.com/d3415380-45a8-41c1-a4b8-a9a6e2f87530/c602e41e-bfee-4da0-8030-46b82ca0664a_rwc_413x0x4788x3743x4788.png?h=430c298736d76827100ed27a8b384a82" alt="Michael Maldonado" />
        <div><h2>{en.contact.owner}</h2><p>Based in London, working with clients across the UK, Europe and Latin America.</p></div>
      </section>
      <Testimonial /><Subscribe />
    </>
  );
}
