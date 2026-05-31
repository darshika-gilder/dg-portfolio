import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import MetricsBar from "../components/sections/MetricsBar";
import Services from "../components/sections/Services";
import Experience from "../components/sections/Experience";
import Work from "../components/sections/Work";
import TechStack from "../components/sections/TechStack";
import Footer from "../components/layout/Footer";

const PortfolioPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <MetricsBar />
      <Services />
      <Experience />
      <Work />
      <TechStack />
      <Footer />
    </>
  );
};

export default PortfolioPage;
