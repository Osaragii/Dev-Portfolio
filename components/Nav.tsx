export default function Nav() {
  return (
    <nav>
      <a href="#" className="nav-logo">
        Devashish Dalai
      </a>
      <ul className="nav-links">
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#skills">Skills</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="mailto:dev.dalai2609@gmail.com" className="nav-cta">
            Hire me →
          </a>
        </li>
      </ul>
    </nav>
  );
}
