// All visible copy lives here. For localization later, add fr.js / es.js with the same shape
// and select the dictionary from a LanguageProvider (default: English).
const WP = 'https://clickmediaproducciones.com/wp-content/uploads/2023/03';
const ccv = (id) => `https://www-ccv.adobe.io/v1/player/ccv/${id}/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View`;

const serviceIcon = (name) => `https://img.icons8.com/ios/100/1e5b6b/${name}.png`;

export const en = {
  lang: 'en',
  brand: 'ClickMedia',
  tagline: 'Audiovisual Producers',
  nav: [
    { to: '/about', label: 'About' },
    { to: '/work', label: 'Our Work' },
    { to: '/services', label: 'Services' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ],
  cta: { about: 'About us', contact: 'Contact us', work: 'See our work' },
  hero: {
    title: 'CLICKMEDIA',
    text: 'Your vision, our method. We create audiovisual productions to cinema standards that make an impact, persuade and position your brand.',
    image: `${WP}/1-1.jpg`,
  },
  who: {
    title: 'Who we are',
    text: 'We are a group of professionals who give every moment to creating innovative ideas, with one goal: meeting our clients’ needs.',
  },
  productions: {
    title: 'Productions',
    text: 'We are highly skilled and fully equipped to meet every audiovisual demand.',
  },
  about: {
    title: 'About us',
    lead: 'Two decades of visual storytelling and global strategy.',
    text: [
      'Experience is not improvised, it is built on set. With more than 20 years in the audiovisual industry, we have delivered feature films, TV spots and large-scale documentaries, and taken on international logistical challenges such as covering the Tour de France (2017) and the Giro d’Italia (2025). We continue to grow our filmography with productions in development that connect realities, including our work with Banco de Alimentos Quito.',
      'We see imagery as a brand’s most powerful asset. That is why we combine professional studio and product photography with strategic branding, helping companies of every size define their identity, structure their values and win their place in the market.',
    ],
    points: [
      'We turn your ideas into unforgettable stories.',
      'We care for every detail of the script.',
      'We protect the essence of your message.',
      'We craft the photography your brand deserves.',
    ],
    image: '/michael_profile_pix.jpg',
    imageAlt: 'Michael Maldonado behind a cinema camera',
  },
  services: {
    title: 'Services',
    text: 'We are a production company creating content across genres with creativity, talent, skill and excellence.',
    help: 'Need help with your audiovisual content? Let’s work together. Contact us and enjoy the ClickMedia experience.',
    iconCredit: { label: 'Icons by Icons8', href: 'https://icons8.com/' },
    items: [
      { title: 'Photography', image: serviceIcon('camera'), text: 'We portray your products or services professionally and give them a distinctive look with specialist retouching.' },
      { title: 'Video', image: serviceIcon('clapperboard'), text: 'We guide you through the whole process: pre-production, production and post-production. Our voice-over artists work in Spanish, English and Polish.' },
      { title: 'Drone', image: serviceIcon('drone'), text: 'Aerial shots take your audiovisual content to another level. With our drone footage, the sky is no longer the limit.' },
      { title: 'Special Effects', image: serviceIcon('video-editing'), text: '2D and 3D video, motion graphics and character animation: animated elements such as characters and moving logos, crafted so your video lands the way you want.' },
      { title: 'Colour Grading', image: serviceIcon('color-palette'), text: 'Colour grading balances colour and lifts the visual quality of images and video. Colour is a powerful tool for conveying emotion, and grading sets the emotional tone of your message.' },
      { title: 'International Coverage', image: serviceIcon('globe'), text: 'We can cover international events anywhere in the world, with live streaming transmitted through LiveU systems.' },
    ],
  },
  testimonial: {
    quote: 'Professional, creative people who deliver an excellent service for our audiovisual projects. Highly recommended!',
    name: 'Arturo Camposano',
    role: 'CEO and Founder, Syshoo',
    image: `${WP}/7.jpg`,
  },
  work: {
    title: 'Our Work',
    items: [
      { title: 'Banco de Alimentos Quito promotional video', category: 'Promotional', image: `${WP}/1-1.jpg` },
      { title: 'Westminster Parks and Gardens documentary', category: 'Documentary', image: `${WP}/2-1.jpg` },
      { title: 'Tour of Poland report', category: 'Report', image: `${WP}/3-1.jpg` },
      { title: 'Petrobell Ecuador corporate film', category: 'Corporate', image: `${WP}/4-1.jpg` },
      { title: 'Short film: Night Without Tomorrow', category: 'Short film', image: `${WP}/5.jpg` },
    ],
    filmsTitle: 'Films by Michael Maldonado',
    filmsText: 'Selected short films, teasers and reels from our director’s portfolio.',
    moreFilms: 'View more films',
    watch: 'Watch',
    films: [
      { title: 'Michael’s Reel', year: 2025, id: 'KIcTRD8qBcZ' },
      { title: 'BAR', year: 2026, id: '2vQzLfX6-Ms' },
      { title: 'Lying of the Hands', year: 2025, id: 'W9QcebvImYQ' },
      { title: 'Infamy', year: 2025, id: 'BXIQ4TBVN-J' },
      { title: 'ALAN (teaser)', year: 2025, id: 'SGUBYaaaQbg' },
      { title: 'Meditation', year: 2025, id: 'QMR27oLMc3n' },
      { title: 'Director’s Cut', year: 2024, id: 'VCFiFaVc_LD' },
      { title: 'The Dream', year: 2024, id: 'CILnaSyJmQR' },
      { title: 'The Fatal Blow', year: 2024, id: '5j4U_r2z8mX' },
      { title: 'The Decision', year: 2023, id: 'PCQvc2PuVIW' },
      { title: 'City of Westminster Borough', year: 2022, id: 'NiYHfp4WmLz' },
    ].map((film) => ({
      ...film,
      embed: ccv(film.id),
      poster: `/film-posters/${film.id}.jpg`,
    })),
  },
  gallery: {
    title: 'Gallery',
    text: 'Production stills and selected films.',
    stillsTitle: 'Production stills',
    open: 'Open',
    close: 'Close',
    portfolio: {
      link: 'View the full film portfolio',
      href: 'https://michael-gt-maldonado.myportfolio.com/portfolio',
      cover: 'https://cdn.myportfolio.com/d3415380-45a8-41c1-a4b8-a9a6e2f87530/c602e41e-bfee-4da0-8030-46b82ca0664a_rwc_413x0x4788x3743x1280.png?h=4d7c53642a09694c14ef8c85483f5a0c',
    },
  },
  subscribe: {
    title: 'Subscribe to ClickMedia',
    text: 'Get news and updates about our services and audiovisual work.',
    placeholder: 'Your email address',
    button: 'Subscribe',
    success: 'You are subscribed. Thank you!',
  },
  contact: {
    title: 'Contact',
    text: 'Tell us about your project and we will get back to you.',
    fields: { name: 'Name', email: 'Email', phone: 'Phone (optional)', service: 'Service', message: 'Message' },
    serviceDefault: 'Select a service',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Message sent. We will reply as soon as we can.',
    networkError: 'We could not reach the server. Check your connection or call us.',
    offices: [
      { city: 'London (main)', phone: '+447466305502', label: '+44 7466 305502' },
      { city: 'London', phone: '+447442793915', label: '+44 7442 793 915' },
    ],
    email: 'info@clickmediaproductions.com',
    location: 'London, United Kingdom',
    owner: 'Michael Maldonado, Director',
  },
  footer: {
    text: 'A team of audiovisual producers ready to give you the best service experience and take your projects to the highest standard of quality.',
    links: 'Links',
    contact: 'Contact',
    rights: `ClickMedia Producciones © ${new Date().getFullYear()}. All rights reserved.`,
  },
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/clickmediaproducciones' },
    { label: 'Instagram', href: 'http://instagram.com/mickelgt/' },
    { label: 'LinkedIn', href: 'http://linkedin.com/in/michael-maldonado-8032411b3' },
    { label: 'Portfolio', href: 'https://michael-gt-maldonado.myportfolio.com/work' },
  ],
  errors: {
    title: 'Something went wrong',
    text: 'The page hit an unexpected problem. Reload it, or go back to the home page.',
    reload: 'Reload page',
    notFoundTitle: 'Page not found',
    notFoundText: 'That address does not exist. Use the menu or return home.',
    home: 'Back to home',
    loading: 'Loading…',
    imageFallback: 'Image unavailable',
  },
};
export default en;
