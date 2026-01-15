import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wifi, Monitor, Coffee, Users, Calendar, Zap } from "lucide-react";
import workspaceImage from "@/assets/workspace.jpg";
import courtyardImage from "@/assets/courtyard.jpg";

const features = [
  {
    icon: Wifi,
    title: "High-Speed Internet",
    description:
      "Fiber connection with 100+ Mbps speeds. Perfect for video calls, large uploads, and uninterrupted work sessions.",
  },
  {
    icon: Monitor,
    title: "Dedicated Workspaces",
    description:
      "Ergonomic desks with mountain views. Work in your room or our shared coworking corner with natural light.",
  },
  {
    icon: Coffee,
    title: "Unlimited Coffee & Tea",
    description:
      "Fuel your productivity with fresh local coffee and traditional Moroccan mint tea, available all day.",
  },
  {
    icon: Users,
    title: "Community Dinners",
    description:
      "Weekly communal dinners where digital nomads share skills, ideas, and stories. Network while enjoying Moroccan cuisine.",
  },
  {
    icon: Calendar,
    title: "Flexible Stays",
    description:
      "Book by the night, week, or month. Extended stays come with special rates and become part of our mountain family.",
  },
  {
    icon: Zap,
    title: "Power Backup",
    description:
      "Solar panels and backup generators ensure your work never stops, even during rare power fluctuations.",
  },
];

const testimonials = [
  {
    quote:
      "I came for a week and stayed for a month. The WiFi is genuinely excellent, and the work-life balance here is unmatched. Morning hikes, afternoon deep work, evening campfires.",
    author: "Sarah K.",
    role: "UX Designer, Berlin",
  },
  {
    quote:
      "Finally found the perfect remote work setup. Fast internet, inspiring views, and a community of like-minded people. Plus, the cost of living is incredibly reasonable.",
    author: "Marcus L.",
    role: "Software Developer, London",
  },
];

const WorkStay = () => {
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
              For Digital Nomads
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Work & Stay
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The office with the best view in Morocco. High-speed WiFi meets 
              mountain peace. Work inspired, live fully.
            </p>
            <div className="divider-line" />
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={workspaceImage}
                  alt="Digital nomad workspace with mountain views"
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
                Your Mountain Office Awaits
              </h2>
              <div className="w-16 h-0.5 bg-primary" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Imagine starting your workday with a view of snow-capped peaks. 
                  Your morning standup happens on a rooftop terrace, coffee in hand, 
                  as the sun rises over the Atlas Mountains.
                </p>
                <p>
                  At Atlas Hideaway, we've created the perfect environment for remote 
                  work: reliable high-speed internet, comfortable workspaces, and a 
                  community of fellow digital nomads who understand the art of 
                  balancing productivity with adventure.
                </p>
                <p>
                  After your work is done, the mountains call. Hike ancient trails, 
                  share tagine with new friends, or simply read a book in our 
                  peaceful courtyard. This is remote work reimagined.
                </p>
              </div>
              <Button asChild size="lg">
                <Link to="/contact">Check Availability</Link>
              </Button>
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 space-y-4"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Everything You Need
            </h2>
            <div className="divider-line" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border/50"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 space-y-4"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              From Our Community
            </h2>
            <div className="divider-line" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-card p-8 rounded-2xl border border-border/50"
              >
                <p className="text-foreground text-lg italic leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-medium text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-background">
        <div className="container-narrow mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Nomad-Friendly Rates
            </h2>
            <div className="divider-line" />

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-card p-8 rounded-2xl border border-border/50">
                <p className="text-muted-foreground mb-2">Nightly</p>
                <p className="font-serif text-4xl text-foreground">€35</p>
                <p className="text-muted-foreground text-sm mt-2">
                  Perfect for a taste
                </p>
              </div>
              <div className="bg-primary p-8 rounded-2xl text-primary-foreground">
                <p className="text-primary-foreground/80 mb-2">Weekly</p>
                <p className="font-serif text-4xl">€200</p>
                <p className="text-primary-foreground/80 text-sm mt-2">
                  Save €45/week
                </p>
              </div>
              <div className="bg-card p-8 rounded-2xl border border-border/50">
                <p className="text-muted-foreground mb-2">Monthly</p>
                <p className="font-serif text-4xl text-foreground">€600</p>
                <p className="text-muted-foreground text-sm mt-2">
                  Best value for long stays
                </p>
              </div>
            </div>

            <p className="text-muted-foreground">
              All rates include workspace, WiFi, breakfast, and access to all amenities.
            </p>

            <Button asChild size="lg">
              <Link to="/contact">Book Your Nomad Stay</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default WorkStay;
