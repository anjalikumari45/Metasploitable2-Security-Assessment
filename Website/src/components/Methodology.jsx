
import SectionTitle from "./SectionTitle";
import { methodology } from "../data/projectData";

function Methodology() {
  return (
    <section className="methodology-section" id="methodology">
      <div className="section-container">

        <SectionTitle
          eyebrow="ASSESSMENT WORKFLOW"
          title="Our Methodology"
          description="A structured approach to understanding the target's security posture."
        />

        <div className="methodology-list">
          {methodology.map((step) => (
            <div className="methodology-card" key={step.number}>

              <span className="method-number">{step.number}</span>

              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Methodology;
