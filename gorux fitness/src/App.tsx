import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Programs } from './components/Programs';
import { Trainers } from './components/Trainers';
import { Nutrition } from './components/Nutrition';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Programs />
      <Trainers />
      <Nutrition />
      <Testimonials />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;