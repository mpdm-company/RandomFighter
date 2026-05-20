import "./src/styles/global.css";

import Navbar      from "./src/components/Navbar";
import Hero        from "./src/components/Hero";
import StatsBar    from "./src/components/StatsBar";
import About       from "./src/components/About";
import Roles       from "./src/components/Roles";
import Plans       from "./src/components/Plans";
import HowItWorks  from "./src/components/HowItWorks";
import Footer      from "./src/components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      {/*<StatsBar />*/}
      <About />
      <Roles />
      <Plans />
      <HowItWorks />
      <Footer />
    </>
  );
}
