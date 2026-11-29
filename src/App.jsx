import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Learning from './components/Learning';
import Labs from './components/Labs';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-page flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Learning />
        <Labs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
