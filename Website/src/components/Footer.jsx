
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div>
          <a href="#home" className="footer-logo">
            CYBER<span>LAB</span>
          </a>

          <p>
            Metasploitable 2 Security Assessment
          </p>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#methodology">Methodology</a>
          <a href="#findings">Findings</a>
          <a href="#evidence">Evidence</a>
        </div>

        <p className="footer-bottom">
          Educational cybersecurity project | Controlled lab environment
        </p>

      </div>
    </footer>
  );
}

export default Footer;
