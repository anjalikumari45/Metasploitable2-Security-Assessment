
import SectionTitle from "./SectionTitle";
import { openPorts } from "../data/projectData";

function PortTable() {
  return (
    <section className="ports-section" id="ports">
      <div className="section-container">

        <SectionTitle
          eyebrow="NETWORK SCANNING"
          title="Open TCP Ports"
          description="Services identified during the Nmap assessment."
        />

        <div className="port-table-wrapper">
          <table className="port-table">
            <thead>
              <tr>
                <th>Port</th>
                <th>Service</th>
                <th>Protocol</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {openPorts.map((item) => (
                <tr key={item.port}>
                  <td>{item.port}</td>
                  <td>{item.service}</td>
                  <td>TCP</td>
                  <td>
                    <span className="port-status">Open</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}

export default PortTable;
