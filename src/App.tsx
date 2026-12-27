import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ParallaxBanner } from './components/ParallaxBanner';
import { PillarsAndChecklistSection } from './components/PillarsAndChecklistSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import type { ServiceItem } from './data/ledgerline';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [prefill, setPrefill] = useState({
    service: 'GST Services',
    message: '',
    entity: 'Private Limited',
    nonce: 0,
  });

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(null);
      setPrefill((prev) => ({
        service: serviceTitle,
        message: `I would like to learn more about ${serviceTitle} and request a consultation.`,
        entity: prev.entity,
        nonce: prev.nonce + 1,
      }));
      window.setTimeout(scrollToContact, 60);
    },
    [scrollToContact]
  );

  const handleRequestChecklistQuote = useCallback(
    (summary: string, entityLabel: string) => {
      setPrefill((prev) => ({
        service: 'Annual Compliance & ROC',
        message: summary,
        entity: entityLabel === 'Proprietorship' ? 'Sole Proprietorship' : entityLabel,
        nonce: prev.nonce + 1,
      }));
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <div className="min-h-screen bg-[#0A0D10]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-sm focus:bg-[#A81E35] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onBookConsultation={scrollToContact} />

      <main id="main-content">
        <HeroSection onBookConsultation={scrollToContact} />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ParallaxBanner />
        <PillarsAndChecklistSection onRequestChecklistQuote={handleRequestChecklistQuote} />
        <TestimonialsSection />
        <ContactSection
          prefillService={prefill.service}
          prefillMessage={prefill.message}
          prefillEntity={prefill.entity}
          prefillNonce={prefill.nonce}
        />
      </main>

      <Footer onSelectService={setSelectedService} />

      <WhatsAppWidget />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquire={handleInquireService}
      />
    </div>
  );
}
