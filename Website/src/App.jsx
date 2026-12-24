
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import LabEnvironment from "./components/LabEnvironment";
import Methodology from "./components/Methodology";
import PortTable from "./components/PortTable";
import Findings from "./components/Findings";
import Evidence from "./components/Evidence";
import Remediation from "./components/Remediation";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <LabEnvironment />
        <Methodology />
        <PortTable />
        <Findings />
        <Evidence />
        <Remediation />
      </main>
      <Footer />
    </>
  );
}

export default App;
