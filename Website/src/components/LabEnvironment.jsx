
import SectionTitle from "./SectionTitle";
import { projectInfo } from "../data/projectData";

function LabEnvironment() {
  return (
    <section className="lab-section" id="lab">
      <div className="section-container">

        <SectionTitle
          eyebrow="TEST ENVIRONMENT"
          title="Laboratory Setup"
          description="The isolated virtual environment used for this assessment."
        />

        <div className="lab-grid">

          <div className="lab-card">
            <span className="lab-icon">⌨</span>
            <h3>Kali Linux</h3>
            <p>Assessment machine used for reconnaissance, scanning and analysis.</p>
          </div>

          <div className="lab-card">
            <span className="lab-icon">▣</span>
            <h3>Metasploitable 2</h3>
            <p>Intentionally vulnerable virtual machine used as the assessment target.</p>
          </div>

          <div className="lab-card">
            <span className="lab-icon">◇</span>
            <h3>VirtualBox</h3>
            <p>Virtualization platform providing the isolated laboratory environment.</p>
          </div>

        </div>

        <div className="lab-network">
          <p>NETWORK CONFIGURATION</p>
          <strong>{projectInfo.environment}</strong>
          <span>Target: {projectInfo.targetIP}</span>
        </div>

      </div>
    </section>
  );
}

export default LabEnvironment;
