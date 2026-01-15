import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import courtyardImage from "@/assets/courtyard.jpg";
import hikingImage from "@/assets/hiking.jpg";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-secondary/30">
        <div className="container-narrow mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-primary font-sans text-sm tracking-[0.2em] uppercase">
              Our Story
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              About Atlas Hideaway
            </h1>
            <div className="divider-line" />
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src={courtyardImage}
                  alt="Atlas Hideaway courtyard"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                A Dream Born in the Mountains
              </h2>
              <div className="w-16 h-0.5 bg-primary" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Atlas Hideaway was born from a simple idea: to create a place where 
                  travelers could experience the soul of Morocco — not through tourist 
                  attractions, but through genuine connection with the land and its people.
                </p>
                <p>
                  Located in the Imlil Valley, just two hours from Marrakech yet worlds 
                  away from its bustling medina, our guesthouse sits at the foot of Mount 
                  Toubkal, North Africa's highest peak. Here, life moves to the rhythm of 
                  nature — the rising sun, the call to prayer, the seasons changing.
                </p>
                <p>
                  Our family has lived in these mountains for generations. When we built 
                  Atlas Hideaway, we did so using traditional techniques: earthen walls 
                  that breathe, wooden beams from local forests, and Berber textiles 
                  woven by village women. Every corner tells a story.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6 order-2 lg:order-1"
            >
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                Our Philosophy
              </h2>
              <div className="w-16 h-0.5 bg-primary" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p className="text-xl font-serif text-foreground italic">
                  "Travel slow. Live simple. Connect deeply."
                </p>
                <p>
                  We believe the best travel experiences happen when we slow down. 
                  When we trade itineraries for wandering. When we share mint tea 
                  with a stranger who becomes a friend.
                </p>
                <p>
                  At Atlas Hideaway, we practice eco-conscious hospitality. Solar 
                  panels power our lights. Rainwater fills our gardens. Our kitchen 
                  serves dishes made from vegetables grown in our own terraces and 
                  bread baked in traditional clay ovens.
                </p>
                <p>
                  We support our village by employing local guides, sourcing from 
                  nearby farms, and contributing to community education projects. 
                  When you stay with us, you become part of something larger than 
                  a vacation — you become part of our mountain family.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src={hikingImage}
                  alt="Hiking in the Atlas Mountains"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              What We Believe
            </h2>
            <div className="divider-line" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Simplicity",
                description:
                  "Less is more. We embrace minimalism not as deprivation, but as clarity. Clear skies, clear minds, clear hearts.",
              },
              {
                title: "Authenticity",
                description:
                  "No pretense, no performance. Just real Moroccan hospitality passed down through generations of mountain dwellers.",
              },
              {
                title: "Connection",
                description:
                  "To the earth beneath your feet. To the people around your table. To the deeper part of yourself that craves stillness.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-card rounded-2xl border border-border/50"
              >
                <h3 className="font-serif text-2xl text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
