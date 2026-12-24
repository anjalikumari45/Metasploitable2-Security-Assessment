
function Navbar() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Methodology", href: "#methodology" },
    { name: "Findings", href: "#findings" },
    { name: "Evidence", href: "#evidence" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">

        <a href="#home" className="nav-logo">
          <span className="logo-icon">⌘</span>
          <span>
            CYBER<span className="logo-highlight">LAB</span>
          </span>
        </a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        <a href="#report" className="nav-button">
          View Report ↗
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
