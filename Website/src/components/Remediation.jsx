
import SectionTitle from "./SectionTitle";

const recommendations = [
  {
    number: "01",
    title: "Secure FTP Access",
    description: "Disable anonymous FTP access and restrict access to authorized users.",
  },
  {
    number: "02",
    title: "Replace Telnet",
    description: "Disable Telnet and use SSH for encrypted remote administration.",
  },
  {
    number: "03",
    title: "Restrict NFS",
    description: "Limit NFS exports to trusted hosts and apply appropriate permissions.",
  },
  {
    number: "04",
    title: "Update Legacy Software",
    description: "Upgrade unsupported services and apply verified security patches.",
  },
  {
    number: "05",
    title: "Secure Remote Access",
    description: "Restrict VNC access and enforce strong authentication controls.",
  },
];

function Remediation() {
  return (
    <section className="remediation-section" id="remediation">
      <div className="section-container">

        <SectionTitle
          eyebrow="SECURITY IMPROVEMENTS"
          title="Recommended Remediation"
          description="Practical measures to reduce the security risks identified during the assessment."
        />

        <div className="remediation-list">
          {recommendations.map((item) => (
            <div className="remediation-card" key={item.number}>
              <span>{item.number}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Remediation;
