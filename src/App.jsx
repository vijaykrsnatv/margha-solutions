<Route path="/test" element={<h1>TEST PAGE</h1>} />
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Candidates from "./pages/Candidates";
import Corporate from "./pages/Corporate";
import Founder from "./pages/Founder";
import Industries from "./pages/Industries";
import ThoughtLeadership from "./pages/ThoughtLeadership";
import Training from "./pages/Training";

function App() {
  const location = useLocation();

  return (
    <>
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/corporate" element={<Corporate />} />
          <Route path="/candidates" element={<Candidates />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/thought-leadership" element={<ThoughtLeadership />} />
          <Route path="/training" element={<Training />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
