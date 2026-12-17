import { Footer } from './components/layout/Footer';
import { SectionMenu } from './components/layout/SectionMenu';
import { About } from './components/sections/About';
import { BeforeAfter } from './components/sections/BeforeAfter';
import { Contact } from './components/sections/Contact';
import { Faq } from './components/sections/Faq';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Testimonials } from './components/sections/Testimonials';
import { WorkSteps } from './components/sections/WorkSteps';

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <BeforeAfter />
        <WorkSteps />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <SectionMenu />
    </>
  );
}

export default App;
