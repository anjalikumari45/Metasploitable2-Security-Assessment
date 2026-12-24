
import SectionTitle from "./SectionTitle";

const evidenceItems = [
  {
    title: "DNS Reconnaissance",
    category: "Reconnaissance",
    file: "/evidence/reconnaissance/dns.txt",
  },
  {
    title: "Network Discovery",
    category: "Scanning",
    file: "/evidence/scanning/hosts.txt",
  },
  {
    title: "Nmap All Ports Scan",
    category: "Scanning",
    file: "/evidence/scanning/allports.txt",
  },
  {
    title: "FTP Security Analysis",
    category: "Vulnerability Analysis",
    file: "/evidence/vulnerability-analysis/ftp_anon.txt",
  },
  {
    title: "SMB Security Analysis",
    category: "Vulnerability Analysis",
    file: "/evidence/vulnerability-analysis/smb_vuln.txt",
  },
  {
    title: "Nikto Web Server Scan",
    category: "Vulnerability Analysis",
    file: "/evidence/vulnerability-analysis/nikto.txt",
  },
];

function Evidence() {
  return (
    <section className="evidence-section" id="evidence">
      <div className="section-container">

        <SectionTitle
          eyebrow="PROJECT DOCUMENTATION"
          title="Evidence & Analysis"
          description="Explore the original outputs collected during the security assessment."
        />

        <div className="evidence-grid">
          {evidenceItems.map((item, index) => (
            <div className="evidence-card" key={index}>
              <span className="evidence-number">
                0{index + 1}
              </span>

              <div className="evidence-icon">▤</div>

              <span className="evidence-category">
                {item.category}
              </span>

              <h3>{item.title}</h3>

              <a
                href={item.file}
                target="_blank"
                rel="noreferrer"
                className="evidence-link"
              >
                View Evidence ↗
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Evidence;
