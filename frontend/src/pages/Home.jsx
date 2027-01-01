import { Hero, Intro, About, ServicesGrid, Testimonial, Films, Subscribe } from '../components/Sections.jsx';

export default function Home() {
  return (<><Hero /><Intro /><About /><ServicesGrid showIconCredit={false} /><Testimonial /><Films preview /><Subscribe /></>);
}
