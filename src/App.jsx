import { useState, useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Pancake from './components/Pancake';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showPancake, setShowPancake] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setShowPancake(false);
  };

  const handleShowPancake = () => {
    setShowPancake(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand" onClick={() => scrollToSection('home')}>
            Matthew Lucas
          </div>
          <div className="nav-links">
            <button
              className={activeSection === 'home' ? 'active' : ''}
              onClick={() => scrollToSection('home')}
            >
              Home
            </button>
            <button
              className={activeSection === 'about' ? 'active' : ''}
              onClick={() => scrollToSection('about')}
            >
              About
            </button>
            <button
              className={activeSection === 'experience' ? 'active' : ''}
              onClick={() => scrollToSection('experience')}
            >
              Experience
            </button>
            <button
              className={activeSection === 'skills' ? 'active' : ''}
              onClick={() => scrollToSection('skills')}
            >
              Skills
            </button>
            <button
              className={activeSection === 'projects' ? 'active' : ''}
              onClick={() => scrollToSection('projects')}
            >
              Projects
            </button>
            <button
              className={showPancake ? 'active pancake-btn' : 'pancake-btn'}
              onClick={handleShowPancake}
            >
              Pancake App
            </button>
            <button
              className={activeSection === 'education' ? 'active' : ''}
              onClick={() => scrollToSection('education')}
            >
              Education
            </button>
            <button
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {showPancake ? (
        <Pancake onBack={() => setShowPancake(false)} />
      ) : (
        <>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects onPancakeClick={handleShowPancake} />
          <Education />
          <Contact />
        </>
      )}
    </div>
  );
}

export default App;
