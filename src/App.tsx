import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import ScheduleSection from './components/ScheduleSection';
import TrackingSection from './components/TrackingSection';
import Testimonial from './components/Testimonial';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustedBy />
      <ScheduleSection />
      <TrackingSection />
      <Testimonial />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;