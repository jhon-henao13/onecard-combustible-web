// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import ComparisonTable from './components/ComparisonTable';
import AppShowcase from './components/AppShowcase';
import SavingsCalculator from './components/SavingsCalculator';
import ImplementationProcess from './components/ImplementationProcess';
import TestimonialsMarquee from './components/TestimonialsMarquee';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ThankYou from './components/ThankYou';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [prefilledEmail, setPrefilledEmail] = useState('');

  const scrollToContactForm = (email = '') => {
    if (typeof email === 'string' && email) {
      setPrefilledEmail(email);
    }

    const target = document.getElementById('solicitar-demo');
    if (!target) return;

    const navbarOffset = 92; // Compensa la altura del Navbar fijo
    const startY = window.scrollY;
    const targetY =
      target.getBoundingClientRect().top + window.scrollY - navbarOffset;
    const distance = targetY - startY;
    const duration = Math.min(950, Math.max(450, Math.abs(distance) * 0.25));

    let startTime = null;
    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        window.dispatchEvent(new Event('contact-form:arrive'));
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <Routes>
      {/* Ruta Principal: Landing Page */}
      <Route
        path="/"
        element={
          <div className="min-h-screen w-full bg-[#00629b] text-white overflow-x-hidden">
            <Navbar onOpenModal={() => scrollToContactForm()} />
            <Hero onOpenModal={scrollToContactForm} />
            <Solutions onOpenModal={() => scrollToContactForm()} />
            <ComparisonTable onOpenModal={() => scrollToContactForm()} />
            <AppShowcase onOpenModal={() => scrollToContactForm()} />
            <SavingsCalculator onOpenModal={() => scrollToContactForm()} />
            <ImplementationProcess onOpenModal={() => scrollToContactForm()} />
            <TestimonialsMarquee />
            <FAQSection />
            <CTASection onOpenModal={() => scrollToContactForm()} />
            <ContactSection initialEmail={prefilledEmail} />
            <Footer />

            {/* Modal Unificado */}
            <ContactModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              initialEmail={prefilledEmail}
            />
          </div>
        }
      />

      {/* Ruta /gracias */}
      <Route path="/gracias" element={<ThankYou />} />
    </Routes>
  );
}

export default App;