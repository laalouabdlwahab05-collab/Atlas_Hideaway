import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-mountains.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Atlas Mountains at golden hour with traditional Berber village"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-narrow mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <p className="text-cream/80 font-sans text-sm md:text-base tracking-[0.3em] uppercase">
            An Eco Guesthouse in Morocco
          </p>
          
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream font-medium leading-tight">
            Where the Mountains
            <br />
            <span className="italic">Whisper Peace</span>
          </h1>

          <p className="text-cream/90 font-sans text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            Escape to a hidden sanctuary in the Atlas Mountains. 
            Reconnect with nature, culture, and yourself.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">Book Your Stay</Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <Link to="/about">Discover Our Story</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-cream/50 rounded-full flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-cream rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
