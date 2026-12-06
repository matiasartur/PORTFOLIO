const LINKS = [
  ['#destaques', 'Destaques'],
  ['#sobre', 'Sobre'],
  ['#mts', 'MTS Studio'],
  ['#stack', 'Stack'],
  ['#repos', 'Repositórios'],
  ['#contato', 'Contato'],
];

export default function Nav() {
  return (
    <>
      <nav className="globalnav">
        <div className="wrap">
          <a href="#top" className="logo">Artur<b>.</b></a>
          <ul>
            {LINKS.map(([href, label]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="localnav">
        <div className="wrap">
          <h2>Artur Matias</h2>
          <div className="right">
            <a className="link" href="#sobre">Visão geral</a>
            <a className="link" href="#repos">Projetos</a>
            <a className="btn sm" href="#contato">Contratar</a>
          </div>
        </div>
      </div>
    </>
  );
}
