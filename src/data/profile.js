// Dados do portfólio — edite aqui para mudar textos, links e repositórios.
// Os textos do site estão em inglês.

export const GITHUB_USER = 'matiasartur';
export const MTS_URL = 'https://mtsstudio.io/';
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

// Contato (usado na janela "Hire me" e na seção de contato)
export const CONTACT = {
  // só o link de mensagem direta (o número não aparece no site)
  whatsapp: 'https://wa.me/5561992160707?text=Hi%20Artur!%20I%20saw%20your%20portfolio.',
  email: 'arturmatias0505@gmail.com',
  linkedin: 'https://www.linkedin.com/in/artur-matias-406a78275/',
};

export const HIGHLIGHTS = [
  { big: 'MTS', grad: true, title: 'Founder of MTS Studio.', text: 'A digital studio built to turn ideas into websites and experiences that impress.' },
  { big: '{ }', title: 'Fullstack, end to end.', text: 'React, Angular and Node every day. From layout to back end, every layer built with care.' },
  { big: '3D', title: 'Interfaces that come alive.', text: 'Animations, 3D effects and micro-interactions that make visitors want to scroll again.' },
  { big: 'Java', title: 'Solid engineering foundation.', text: 'Management systems built in Java, focused on object-oriented design and good practices.' },
];

export const STUDIO_CARDS = [
  { icon: '✦', title: 'Design', text: 'Clean, elegant interfaces with animations and details that elevate your brand.' },
  { icon: '</>', title: 'Development', text: 'Fullstack websites and applications, responsive and optimized for every screen.' },
  { icon: '◎', title: 'Experience', text: 'From the first sketch to the live website, with attention to every step of the project.' },
];

// Cores dos pontinhos e etiquetas: tons claros da paleta (esmeralda, creme, bordô, areia)
const EMERALD = '#6FBF9A', CREAM = '#E3D3AC', BORDO = '#C9726A', SAND = '#A69E8C';

export const STACK = [
  ['React', EMERALD], ['Angular', BORDO], ['Node.js', EMERALD], ['JavaScript', CREAM],
  ['TypeScript', SAND], ['Java', BORDO], ['HTML5', CREAM], ['CSS3', EMERALD],
  ['Git & GitHub', SAND], ['Netlify', EMERALD],
];

export const LANG_COLORS = {
  JavaScript: CREAM, TypeScript: SAND, Java: BORDO, CSS: EMERALD, HTML: CREAM, Python: SAND,
};

// Descrições em inglês e links extras dos repositórios.
// Têm prioridade sobre a descrição do GitHub (que está em português).
export const REPO_EXTRA = {
  MTS_Studio: { desc: 'Official website of MTS Studio, my web development studio.', demo: 'https://mtsstudio.io/', featured: true },
  'Site-3d-MTSCODE': { desc: 'Website with 3D elements and immersive animations.', demo: 'https://matiasartur.github.io/Site-3d-MTSCODE/' },
  PousadaSoleMar: { desc: 'Inn management system built in Java.' },
  TrabalhoRoberHotel: { desc: 'Hotel management system built in Java.' },
  hotelRober: { desc: 'Hotel system in Java, built with AI assistance (Claude).' },
  'Conversor-Real-Dolar-Euro': { desc: 'Currency converter: Brazilian Real to Dollar and Euro.', demo: 'https://matiasartur.github.io/Conversor-Real-Dolar-Euro/' },
  randomizador: { desc: 'Random number generator with a simple, straightforward interface.', demo: 'https://matiasartur.github.io/randomizador/' },
  'easy-shopping': { desc: 'Responsive e-commerce landing page.', demo: 'https://matiasartur.github.io/easy-shopping/' },
  'aniversario-alvaro': { desc: 'Personalized birthday celebration page.' },
};

export const HIDDEN_REPOS = new Set([GITHUB_USER]); // esconde o repositório de perfil

// Usado na hora, antes da resposta da API do GitHub (ou se ela falhar)
const gh = name => `${GITHUB_URL}/${name}`;
export const FALLBACK_REPOS = [
  { name: 'MTS_Studio', language: 'CSS', stargazers_count: 0, pushed_at: '2026-11-26', html_url: gh('MTS_Studio') },
  { name: 'PousadaSoleMar', language: 'Java', stargazers_count: 0, pushed_at: '2026-11-20', html_url: gh('PousadaSoleMar') },
  { name: 'TrabalhoRoberHotel', language: 'Java', stargazers_count: 0, pushed_at: '2026-11-16', html_url: gh('TrabalhoRoberHotel') },
  { name: 'hotelRober', language: 'Java', stargazers_count: 0, pushed_at: '2026-11-16', html_url: gh('hotelRober') },
  { name: 'aniversario-alvaro', language: 'HTML', stargazers_count: 0, pushed_at: '2026-06-10', html_url: gh('aniversario-alvaro') },
  { name: 'Site-3d-MTSCODE', language: 'CSS', stargazers_count: 1, pushed_at: '2026-04-17', html_url: gh('Site-3d-MTSCODE') },
  { name: 'randomizador', language: 'CSS', stargazers_count: 0, pushed_at: '2026-04-17', html_url: gh('randomizador') },
  { name: 'Conversor-Real-Dolar-Euro', language: 'JavaScript', stargazers_count: 0, pushed_at: '2026-04-16', html_url: gh('Conversor-Real-Dolar-Euro') },
  { name: 'easy-shopping', language: 'CSS', stargazers_count: 0, pushed_at: '2026-04-15', html_url: gh('easy-shopping') },
];
