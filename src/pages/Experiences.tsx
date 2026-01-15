import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mountain, Flame, Heart, Sparkles } from "lucide-react";
import hikingImage from "@/assets/hiking.jpg";
import campfireImage from "@/assets/campfire.jpg";
import romanticDinnerImage from "@/assets/romantic-dinner.jpg";
import courtyardImage from "@/assets/courtyard.jpg";

const experiences = [
  {
    id: "hiking",
    title: "Hiking & Village Walks",
    image: hikingImage,
    icon: Mountain,
    description:
      "Explore ancient trails with local Amazigh guides. From gentle valley walks to challenging summit climbs, discover hidden waterfalls, remote villages, and viewpoints that take your breath away.",
    highlights: [
      "Half-day valley walks through terraced fields",
      "Full-day treks to mountain summits",
      "Multi-day expeditions to Mount Toubkal",
      "Village visits with traditional tea ceremonies",
    ],
  },
  {
    id: "campfire",
    title: "Campfire Nights & Local Music",
    image: campfireImage,
    icon: Flame,
    description:
      "As darkness falls over the mountains, gather around the fire pit. Share stories with fellow travelers while local musicians fill the air with traditional Berber melodies under a canopy of stars.",
    highlights: [
      "Weekly campfire gatherings",
      "Traditional Amazigh music performances",
      "Stargazing sessions with clear mountain skies",
      "Storytelling from village elders",
    ],
  },
  {
    id: "romantic",
    title: "Romantic Dinners Under the Stars",
    image: romanticDinnerImage,
    icon: Heart,
    description:
      "For couples seeking magic, we create intimate dining experiences on our rooftop terrace. Savor a candlelit tagine while the sun sets over the Atlas peaks and stars emerge one by one.",
    highlights: [
      "Private rooftop dinner setup",
      "Multi-course traditional Moroccan menu",
      "Local wine or Moroccan mint tea pairing",
      "Customizable for special occasions",
    ],
  },
  {
    id: "wellness",
    title: "Yoga, Meditation & Workshops",
    image: courtyardImage,
    icon: Sparkles,
    description:
      "Begin your day with sunrise yoga overlooking the mountains. Join meditation sessions in our peaceful garden. Participate in cultural workshops from cooking classes to Berber carpet weaving.",
    highlights: [
      "Daily sunrise yoga sessions",
      "Guided meditation in nature",
      "Moroccan cooking workshops",
      "Traditional craft demonstrations",
    ],
  },
];

const Experiences = () => {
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
              Beyond Accommodation
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Experiences
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We don't just offer a place to sleep — we offer a journey. 
              Discover the magic of the Atlas through curated experiences.
            </p>
            <div className="divider-line" />
          </motion.div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto space-y-24">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Image */}
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                    <exp.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="font-serif text-3xl text-foreground">
                    {exp.title}
                  </h2>
                </div>

                <p className="text-muted-foreground leading-relaxed text-lg">
                  {exp.description}
                </p>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild size="lg">
                  <Link to="/contact">Book This Experience</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-narrow mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl">
              Create Your Own Adventure
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mt-4">
              Have something special in mind? We love crafting custom experiences 
              tailored to your interests and dreams.
            </p>
            <Button
              asChild
              variant="heroOutline"
              size="lg"
              className="mt-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link to="/contact">Let's Plan Together</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Experiences;
