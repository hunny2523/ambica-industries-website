import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Import main pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Machinery from './pages/Machinery';
import Industries from './pages/Industries';
import Quality from './pages/Quality';
import Clients from './pages/Clients';
import Contact from './pages/Contact';

// Import service sub-pages
import CNCMachining from './pages/services/CNCMachining';
import BearingRings from './pages/services/BearingRings';
import BrakeDrums from './pages/services/BrakeDrums';
import TextileGears from './pages/services/TextileGears';
import JobWork from './pages/services/JobWork';
import Fabrication from './pages/services/Fabrication';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-ambica-background">
        <Navbar />
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/machinery" element={<Machinery />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Service Sub-Routes */}
          <Route path="/services/cnc-machining" element={<CNCMachining />} />
          <Route path="/services/bearing-rings" element={<BearingRings />} />
          <Route path="/services/brake-drums" element={<BrakeDrums />} />
          <Route path="/services/textile-gears" element={<TextileGears />} />
          <Route path="/services/job-work" element={<JobWork />} />
          <Route path="/services/fabrication" element={<Fabrication />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
