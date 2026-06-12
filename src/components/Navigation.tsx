import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import logo from "@/assets/logo.png";
import { whatsappUrl } from "@/lib/whatsapp";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass shadow-soft py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo} alt="Ecoversal Hub" className="h-11 w-11 rounded-full object-cover" />
            <div className="hidden sm:block leading-tight">
              <div className="font-display text-lg font-semibold tracking-wide">ECOVERSAL <span className="text-gold">Hub</span></div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Pure Herbal Hair Therapy</div>
            </div>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#results" className="hover:text-gold transition-colors">Results</a>
            <a href="#ingredients" className="hover:text-gold transition-colors">Ingredients</a>
            <a href="#how" className="hover:text-gold transition-colors">How It Works</a>
            <a href="#reviews" className="hover:text-gold transition-colors">Reviews</a>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-gold text-foreground px-5 py-2.5 rounded-full text-sm font-medium shadow-soft hover:shadow-luxury transition-all hover:scale-105"
          >
            Order Now
          </a>
        </div>
      </motion.nav>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] gradient-gold z-[60] origin-left"
      />
    </>
  );
}
