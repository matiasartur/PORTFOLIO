const LINKS = [
  ['#destaques', 'Highlights'],
  ['#sobre', 'About'],
  ['#mts', 'MTS Studio'],
  ['#stack', 'Stack'],
  ['#repos', 'Repositories'],
  ['#contato', 'Contact'],
];

export default function Nav({ onHire }) {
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
            <a className="link" href="#sobre">Overview</a>
            <a className="link" href="#repos">Projects</a>
            <button className="btn sm" onClick={onHire}>Hire me</button>
          </div>
        </div>
      </div>
    </>
  );
}
