
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-label">
            <span className="status-dot"></span>
            CYBERSECURITY MINI PROJECT
          </div>

          <h1>
            Metasploitable 2
            <span> Security Assessment</span>
          </h1>

          <p className="hero-description">
            Exploring network security, identifying exposed services,
            analyzing vulnerabilities, and understanding practical
            cybersecurity risks in a controlled virtual lab.
          </p>

          <div className="hero-tags">
            <span>Kali Linux</span>
            <span>Nmap</span>
            <span>VirtualBox</span>
          </div>

          <div className="hero-buttons">
            <a href="#findings" className="primary-button">
              Explore Findings ↗
            </a>

            <a href="#about" className="secondary-button">
              Explore Project
            </a>
          </div>

          <div className="hero-meta">
            <div>
              <strong>01</strong>
              <span>Security Assessment</span>
            </div>

            <div>
              <strong>30</strong>
              <span>Open TCP Ports</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Assessment Stages</span>
            </div>
          </div>

        </div>

        <div className="hero-visual">
          <div className="terminal-window">

            <div className="terminal-header">
              <div className="terminal-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>kali@security-lab:~</span>
            </div>

            <div className="terminal-body">
              <p className="terminal-muted">
                root@kali:~#
              </p>

              <p>
                <span className="terminal-green">$</span>
                nmap -sV 192.168.56.101
              </p>

              <p className="terminal-blue">
                Starting Nmap Network Scan...
              </p>

              <p className="terminal-green">
                [✓] Target identified
              </p>

              <p className="terminal-green">
                [✓] Open ports reviewed
              </p>

              <p className="terminal-green">
                [✓] Services analyzed
              </p>

              <p className="terminal-yellow">
                [!] Security review completed
              </p>

              <p className="terminal-muted">
                root@kali:~# _
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
