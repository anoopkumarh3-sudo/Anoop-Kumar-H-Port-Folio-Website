import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import FreeDemoOffer from "@/components/FreeDemoOffer";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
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
        
        {/* Section 2.5: Services offered */}
        <Services />
        
        {/* Section 2.8: Free Demo Website Offer Callout */}
        <FreeDemoOffer />
        
        {/* Section 3: Projects showcase & certificate card */}
        <Projects />
        
        {/* Section 3.5: Client Testimonials */}
        <Testimonials />
        
        {/* Section 4: Contact form & quick link cards */}
        <Contact />
      </main>
      
      {/* Universal branding footer */}
      <Footer />
    </>
  );
}

