
import SectionTitle from "./SectionTitle";
import { projectInfo } from "../data/projectData";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-container">

        <SectionTitle
          eyebrow="ABOUT THE PROJECT"
          title="Understanding the Assessment"
          description="A practical exploration of network security in a controlled laboratory environment."
        />

        <div className="about-grid">
          <div className="about-text">
            <h3>Project Overview</h3>

            <p>{projectInfo.description}</p>

            <p>
              The assessment focused on identifying exposed
              network services, reviewing their configurations,
              and understanding potential security risks.
            </p>
          </div>

          <div className="about-details">
            <div>
              <span>Target Machine</span>
              <strong>{projectInfo.target}</strong>
            </div>

            <div>
              <span>Target IP</span>
              <strong>{projectInfo.targetIP}</strong>
            </div>

            <div>
              <span>Attacker Machine</span>
              <strong>{projectInfo.attackerMachine}</strong>
            </div>

            <div>
              <span>Environment</span>
              <strong>{projectInfo.environment}</strong>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
