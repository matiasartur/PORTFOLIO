// Dados do portfólio: links, contato, stack e repositórios.
// Os TEXTOS do site (inglês e português) ficam em src/i18n/strings.jsx.

export const GITHUB_USER = 'matiasartur';
export const MTS_URL = 'https://mtsstudio.io/';
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

// Contato (usado na janela "Hire me" e na seção de contato)
export const CONTACT = {
  // só o link de mensagem direta (o número não aparece no site)
  whatsapp: 'https://wa.me/5561992160707', // a mensagem pronta vem do idioma (i18n/strings.jsx)
  email: 'arturmatias0505@gmail.com',
  linkedin: 'https://www.linkedin.com/in/artur-matias-406a78275/',
};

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

// Links extras dos repositórios (as descrições ficam em src/i18n/strings.jsx).
export const REPO_EXTRA = {
  MTS_Studio: { demo: 'https://mtsstudio.io/', featured: true },
  'Site-3d-MTSCODE': { demo: 'https://matiasartur.github.io/Site-3d-MTSCODE/' },
  PousadaSoleMar: {},
  TrabalhoRoberHotel: {},
  hotelRober: {},
  'Conversor-Real-Dolar-Euro': { demo: 'https://matiasartur.github.io/Conversor-Real-Dolar-Euro/' },
  randomizador: { demo: 'https://matiasartur.github.io/randomizador/' },
  'easy-shopping': { demo: 'https://matiasartur.github.io/easy-shopping/' },
  'aniversario-alvaro': {},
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
