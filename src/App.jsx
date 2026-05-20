import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Hero from './sections/Hero';
import Benefits from './sections/Benefits';
import HowItWorks from './sections/HowItWorks';
import Differentials from './sections/Differentials';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Footer from './sections/Footer';
import LGPDSection from './sections/LGPDSection';

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <Differentials />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <LGPDSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
