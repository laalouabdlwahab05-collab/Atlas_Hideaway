import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, Heart, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";

const audiences = [
  {
    icon: Compass,
    title: "Backpackers",
    subtitle: "Adventure Awaits",
    description:
      "Affordable dorms, mountain treks, and a vibrant community of fellow travelers. Share stories around the campfire and explore ancient trails.",
    link: "/accommodation",
    color: "bg-olive",
  },
  {
    icon: Heart,
    title: "Couples",
    subtitle: "Romance & Serenity",
    description:
      "Private rooms with mountain views, candlelit dinners under the stars, and peaceful mornings in nature. Rekindle your connection.",
    link: "/accommodation",
    color: "bg-primary",
  },
  {
    icon: Laptop,
    title: "Digital Nomads",
    subtitle: "Work & Inspire",
    description:
      "High-speed WiFi, inspiring workspaces, and a community of like-minded creators. Balance productivity with adventure.",
    link: "/work-stay",
    color: "bg-sky",
  },
];

const AudienceCards = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-wide mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <p className="text-primary font-sans text-sm tracking-[0.2em] uppercase">
            Your Mountain Escape
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
            Find Your Perfect Stay
          </h2>
          <div className="divider-line" />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 h-full flex flex-col card-hover border border-border/50">
                {/* Icon */}
                <div
                  className={`w-14 h-14 ${audience.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <audience.icon className="w-7 h-7 text-cream" />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <p className="text-muted-foreground text-sm font-sans">
                    {audience.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl text-foreground">
                    {audience.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {audience.description}
                  </p>
                </div>

                {/* CTA */}
                <div className="mt-6 pt-6 border-t border-border">
                  <Button asChild variant="outline" className="w-full">
                    <Link to={audience.link}>Learn More</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudienceCards;
