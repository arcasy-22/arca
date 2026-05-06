import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ROICalculator from './components/ROICalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-navy-900">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <Services />

      {/* ROI Calculator */}
      <ROICalculator />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}
