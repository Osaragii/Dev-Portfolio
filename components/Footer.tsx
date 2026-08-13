export default function Footer() {
  return (
    <footer>
      <p>© {new Date().getFullYear()} Devashish Dalai</p>
      <div className="footer-links">
        <a href="https://github.com/Osaragii" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/devashish-dalai"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a href="mailto:dev.dalai2609@gmail.com">Email</a>
      </div>
    </footer>
  );
}
