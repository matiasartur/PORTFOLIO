// Dados do portfólio — edite aqui para mudar textos, links e repositórios.

export const GITHUB_USER = 'matiasartur';
export const MTS_URL = 'https://mtsstudio.io/';
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

export const HIGHLIGHTS = [
  { big: 'MTS', grad: true, title: 'Fundador da MTS Studio.', text: 'Um estúdio digital criado para transformar ideias em sites e experiências que impressionam.' },
  { big: '{ }', title: 'Fullstack de ponta a ponta.', text: 'React, Angular e Node no dia a dia. Do layout ao back-end, cada camada pensada com cuidado.' },
  { big: '3D', title: 'Interfaces que ganham vida.', text: 'Animações, efeitos 3D e microinterações que fazem o visitante querer rolar a página de novo.' },
  { big: 'Java', title: 'Base sólida em engenharia.', text: 'Sistemas de gestão em Java desenvolvidos na faculdade, com foco em orientação a objetos e boas práticas.' },
];

export const STUDIO_CARDS = [
  { icon: '✦', title: 'Design', text: 'Interfaces limpas e elegantes, com animações e detalhes que valorizam a sua marca.' },
  { icon: '</>', title: 'Desenvolvimento', text: 'Sites e aplicações fullstack, responsivos e otimizados para qualquer tela.' },
  { icon: '◎', title: 'Experiência', text: 'Do primeiro esboço até o site no ar, com atenção a cada etapa do projeto.' },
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

// Descrições e links extras para repositórios sem descrição no GitHub
export const REPO_EXTRA = {
  MTS_Studio: { desc: 'Site oficial da MTS Studio, meu estúdio de desenvolvimento web.', demo: 'https://mtsstudio.io/', featured: true },
  'Site-3d-MTSCODE': { desc: 'Site com elementos 3D e animações imersivas.', demo: 'https://matiasartur.github.io/Site-3d-MTSCODE/' },
  PousadaSoleMar: { desc: 'Sistema de gestão para pousada em Java — projeto de conclusão da matéria LPII.' },
  TrabalhoRoberHotel: { desc: 'Sistema de gestão hoteleira em Java — projeto de conclusão da matéria LPII.' },
  hotelRober: { desc: 'Sistema de hotel em Java desenvolvido com apoio de IA (Claude).' },
  'Conversor-Real-Dolar-Euro': { desc: 'Conversor de moedas: Real para Dólar e Euro.', demo: 'https://matiasartur.github.io/Conversor-Real-Dolar-Euro/' },
  randomizador: { desc: 'Gerador de números aleatórios com interface simples e direta.', demo: 'https://matiasartur.github.io/randomizador/' },
  'easy-shopping': { desc: 'Landing page de e-commerce responsiva.', demo: 'https://matiasartur.github.io/easy-shopping/' },
  'aniversario-alvaro': { desc: 'Página comemorativa de aniversário personalizada.' },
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
