
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Manifesto from './components/Manifesto';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Background from './components/Background';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-slate-200 antialiased selection:bg-cyan-500 selection:text-white">
      <Background />
      <Navbar />
      
      <main className="flex flex-col">
        <Hero />
        <About />
        <Manifesto />
        <Skills />
        <Experience />
        <Projects />
      </main>
      
      <Contact />
    </div>
  );
};

export default App;
