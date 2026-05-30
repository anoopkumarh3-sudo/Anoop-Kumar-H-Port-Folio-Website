import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky navigation header */}
      <Navbar />
      
      {/* Scrollable sections */}
      <main className="flex-grow flex flex-col">
        {/* Section 1: Hero landing page */}
        <Hero />
        
        {/* Section 2: Skills & statistics */}
        <Skills />
        
        {/* Section 3: Projects showcase & certificate card */}
        <Projects />
        
        {/* Section 4: Contact form & quick link cards */}
        <Contact />
      </main>
      
      {/* Universal branding footer */}
      <Footer />
    </>
  );
}

