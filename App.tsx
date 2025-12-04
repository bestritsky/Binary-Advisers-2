import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import ProcessSection from './components/ProcessSection';
import ServicesSection from './components/ServicesSection';
import ResultsSection from './components/ResultsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import QuizModal from './components/QuizModal';

function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const toggleQuiz = () => setIsQuizOpen(!isQuizOpen);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onOpenQuiz={toggleQuiz} />
      
      <main className="flex-grow">
        <Hero onOpenQuiz={toggleQuiz} />
        <ProblemSection />
        <ProcessSection />
        <ServicesSection />
        <ResultsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
      
      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
    </div>
  );
}

export default App;