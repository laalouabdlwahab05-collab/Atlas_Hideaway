import { motion } from "framer-motion";
import courtyardImage from "@/assets/courtyard.jpg";

const StorySection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-wide mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src={courtyardImage}
                alt="Peaceful courtyard at Atlas Hideaway"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-primary font-sans text-sm tracking-[0.2em] uppercase">
              Our Story
            </p>
            
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
              A Refuge Born from 
              <span className="text-primary italic"> Love of the Land</span>
            </h2>

            <div className="w-16 h-0.5 bg-primary" />

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nestled in the heart of the Imlil Valley, Atlas Hideaway began as a dream — 
                a place where travelers could experience the raw beauty of Morocco's mountains 
                while living in harmony with local traditions.
              </p>
              <p>
                Built with traditional techniques and local materials, our guesthouse honors 
                the Amazigh heritage that has shaped these mountains for centuries. Here, 
                time moves differently. The morning call to prayer echoes across the valley, 
                and evenings are lit by stars you've forgotten existed.
              </p>
              <p>
                Whether you seek adventure, romance, or a quiet place to work and reflect, 
                Atlas Hideaway welcomes you home.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
