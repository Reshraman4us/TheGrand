'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import ReservationSection from "@/components/ReservationSection";
import OrderNowSection from "@/components/OrderNowSection";
import SuiteBooking from "@/components/SuiteBooking";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import { motion, useScroll, useSpring } from "motion/react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative selection:bg-brand-gold selection:text-white">
      {/* Dynamic Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-gold z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <div className="relative">
        <Hero />
        
        {/* Transitional Elements */}
        <div className="relative z-10 -mt-20">
          <MenuSection />
          <ReservationSection />
          <SuiteBooking />
          <OrderNowSection />
          <ContactSection />
          
          {/* Story Section Placeholder for spacing/visual rhythm */}
          <section id="story" className="py-32 bg-brand-black text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,#D4AF37_0%,transparent_70%)]" />
            </div>
            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <h3 className="font-serif text-4xl md:text-6xl text-white mb-10 leading-tight">
                    ESTABLISHED <span className="italic text-brand-gold">MCMXXVI</span><br />
                    REINVENTED FOR <span className="italic text-brand-gold">MMXXVI</span>
                </h3>
                <p className="text-white/50 text-lg font-light leading-loose">
                    A century of culinary passion, now enhanced by the precision of 2026 intelligence. The Grand Atrium isn&apos;t just a place to eat; it&apos;s a testament to human creativity amplified by modern innovation.
                </p>
                <div className="mt-16 flex items-center justify-center space-x-12 opacity-30 grayscale">
                    <img src="https://picsum.photos/seed/award1/100/100" className="w-20 invert" alt="Award 1" referrerPolicy="no-referrer" />
                    <img src="https://picsum.photos/seed/award2/100/100" className="w-20 invert" alt="Award 2" referrerPolicy="no-referrer" />
                    <img src="https://picsum.photos/seed/award3/100/100" className="w-20 invert" alt="Award 3" referrerPolicy="no-referrer" />
                </div>
            </div>
          </section>

          <Footer />
        </div>
      </div>

      <AIChatbot />
    </main>
  );
}
