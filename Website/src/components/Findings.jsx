
import { findings } from "../data/projectData";
import SectionTitle from "./SectionTitle";

function Findings() {
  return (
    <section className="findings-section" id="findings">

      <div className="section-container">

        <SectionTitle
          eyebrow="VULNERABILITY ANALYSIS"
          title="Security Findings"
          description="A review of exposed services and potential security weaknesses identified during the assessment."
        />

        <div className="findings-grid">

          {findings.map((finding) => (
            <div className="finding-card" key={finding.id}>

              <div className="finding-top">
                <span className="finding-id">
                  {finding.id}
                </span>

                <span
                  className={`severity severity-${finding.severity.toLowerCase()}`}
                >
                  {finding.severity}
                </span>
              </div>

              <h3>{finding.title}</h3>

              <p className="finding-description">
                {finding.description}
              </p>

              <div className="finding-service">
                <span>Service: {finding.service}</span>

                {finding.port && (
                  <span>Port: {finding.port}</span>
                )}
              </div>

              <div className="finding-fix">
                <strong>Recommended Fix</strong>
                <p>{finding.recommendation}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Findings;
