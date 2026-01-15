import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import campfireImage from "@/assets/campfire.jpg";

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={campfireImage}
          alt="Campfire gathering under the stars"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-earth/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-narrow mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-tight">
            Ready to Escape the Ordinary?
          </h2>
          
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Join us in the Atlas Mountains for an experience that will stay with you 
            long after you leave. Adventure, peace, and authentic connection await.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">Book Your Stay</Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
