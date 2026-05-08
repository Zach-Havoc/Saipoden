import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Learning from './components/Learning';
import Labs from './components/Labs';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-darker flex flex-col font-sans selection:bg-brand-accent/30 selection:text-white">
      <Navbar />
      <main className="flex-grow flex flex-col gap-12 md:gap-24">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Learning />
        <Labs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
