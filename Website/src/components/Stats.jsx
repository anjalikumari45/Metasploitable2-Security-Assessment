
import { projectStats } from "../data/projectData";

function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-container">

        {projectStats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h2>{stat.value}<span>+</span></h2>
            <p>{stat.label}</p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stats;
