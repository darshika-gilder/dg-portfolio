export default function Navbar() {
  return (
    <header className="lendex-navbar">
      <div className="nav-logo">
        <span className="logo-symbol">&lt;DGDEV/&gt;</span>
      </div>
      <nav className="nav-links">
        <a href="#home" className="active">
          Home
        </a>
        <a href="#service">Services</a>
        <a href="#experience">Experience</a>
        <a href="#work">Work</a>
      </nav>
      <a href="mailto:darshikawp@gmail.com" className="nav-cta-btn">
        Contact Me <span className="arrow">&rarr;</span>
      </a>
    </header>
  );
}
