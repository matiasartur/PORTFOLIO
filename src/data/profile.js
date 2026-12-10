export const GITHUB_USER = 'matiasartur';
export const MTS_URL = 'https://mtsstudio.io/';
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

export const CONTACT = {
  whatsapp: 'https://wa.me/5561992160707',
  email: 'arturmatias0505@gmail.com',
  linkedin: 'https://www.linkedin.com/in/matiasartur/',
};

const EMERALD = '#6FBF9A';
const CREAM = '#E3D3AC';
const BORDO = '#C9726A';
const SAND = '#A69E8C';

export const STACK = [
  ['React', EMERALD],
  ['Angular', BORDO],
  ['Node.js', EMERALD],
  ['JavaScript', CREAM],
  ['TypeScript', SAND],
  ['Java', BORDO],
  ['Python', SAND],
  ['HTML5', CREAM],
  ['CSS3', EMERALD],
  ['Git & GitHub', SAND],
  ['Netlify', EMERALD],
];

export const LANG_COLORS = {
  JavaScript: CREAM,
  TypeScript: SAND,
  Java: BORDO,
  CSS: EMERALD,
  HTML: CREAM,
  Python: SAND,
};

export const REPO_EXTRA = {
  MTS_Studio: { demo: 'https://mtsstudio.io/', featured: true },
  'Site-3d-MTSCODE': {
    title: 'Site 3D MTSCODE',
    demo: 'https://mtscode1.netlify.app/',
  },
  PousadaSoleMar: {
    title: 'Pousada Sol e Mar',
    demo: 'https://projetopousadasolemar.netlify.app/',
  },
  PORTFOLIO: { title: 'Portfólio', demo: 'https://devmatiasartur.netlify.app/' },
  TrabalhoRoberHotel: {},
  hotelRober: {},
  Conversor: { demo: 'https://conversormatias.netlify.app/' },
  randomizador: { demo: 'https://randomizadormts.netlify.app/' },
  'easy-shopping': { demo: 'https://easyshoppingmts.netlify.app/' },
  'aniversario-alvaro': {
    title: 'Aniversário Álvaro',
    demo: 'https://aniversarioalvaro.netlify.app/',
  },
  'Vagas-TI': {
    title: 'Vagas TI',
    language: 'Python',
    demo: 'https://vagastimts.netlify.app/',
  },
  BEACHTENNIS: { demo: 'https://marebeach.netlify.app/' },
  'RTX-5090': { demo: 'https://rtx5090cinematic.netlify.app/' },
};

export const HIDDEN_REPOS = new Set([GITHUB_USER]);

const repo = (name, language, stars, pushedAt) => ({
  name,
  language,
  stargazers_count: stars,
  pushed_at: pushedAt,
  html_url: `${GITHUB_URL}/${name}`,
});

export const FALLBACK_REPOS = [
  repo('Vagas-TI', 'Python', 1, '2026-12-07'),
  repo('MTS_Studio', 'CSS', 0, '2026-11-26'),
  repo('PousadaSoleMar', 'Java', 0, '2026-11-20'),
  repo('TrabalhoRoberHotel', 'Java', 0, '2026-11-16'),
  repo('hotelRober', 'Java', 0, '2026-11-16'),
  repo('aniversario-alvaro', 'HTML', 0, '2026-06-10'),
  repo('Site-3d-MTSCODE', 'CSS', 1, '2026-04-17'),
  repo('randomizador', 'CSS', 0, '2026-04-17'),
  repo('Conversor', 'JavaScript', 0, '2026-04-16'),
  repo('easy-shopping', 'CSS', 0, '2026-04-15'),
];
