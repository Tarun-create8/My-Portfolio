import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Coursework from './components/Coursework';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-500">
        <Header />
        <Hero />
        <Education />
        <Skills />
        <Projects />
        <Coursework />
        <Contact />
      </div>
    </ThemeProvider>
  );
}

export default App;