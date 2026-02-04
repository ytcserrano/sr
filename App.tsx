
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import RitualGuide from './pages/RitualGuide';
import Community from './pages/Community';
import LegalPage from './pages/LegalPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<ProductPage />} />
            <Route path="/ritual" element={<RitualGuide />} />
            <Route path="/community" element={<Community />} />
            <Route path="/about" element={<LegalPage title="The StillRise Way" type="about" />} />
            <Route path="/faq" element={<LegalPage title="Frequently Asked" type="faq" />} />
            <Route path="/shipping" element={<LegalPage title="Shipping & Returns" type="shipping" />} />
            <Route path="/privacy" element={<LegalPage title="Privacy Policy" type="privacy" />} />
            <Route path="/terms" element={<LegalPage title="Terms of Service" type="terms" />} />
            <Route path="/contact" element={<LegalPage title="Get in Touch" type="contact" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
