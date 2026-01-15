import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Heart, Wifi, Star } from "lucide-react";
import dormImage from "@/assets/dorm-room.jpg";
import privateRoomImage from "@/assets/private-room.jpg";
import workspaceImage from "@/assets/workspace.jpg";

const rooms = [
  {
    id: "dorm",
    title: "Shared Dorm",
    subtitle: "For Backpackers",
    price: "From €15/night",
    image: dormImage,
    icon: Users,
    features: [
      "Comfortable bunk beds with privacy curtains",
      "Shared bathroom with hot water",
      "Personal locker and charging station",
      "Access to common areas and rooftop terrace",
      "Breakfast included",
    ],
    benefits:
      "Meet fellow travelers, share stories, and create lasting friendships in our welcoming community space.",
  },
  {
    id: "private",
    title: "Private Room",
    subtitle: "For Couples",
    price: "From €45/night",
    image: privateRoomImage,
    icon: Heart,
    features: [
      "Queen-size bed with premium linens",
      "Private bathroom with traditional tadelakt walls",
      "Mountain or garden views",
      "Traditional Berber decor",
      "Breakfast included",
    ],
    benefits:
      "Enjoy intimate moments in your own sanctuary, with romantic dinners and stargazing available on request.",
  },
  {
    id: "nomad",
    title: "Nomad Suite",
    subtitle: "For Digital Nomads",
    price: "From €35/night",
    image: workspaceImage,
    icon: Wifi,
    features: [
      "Dedicated workspace with ergonomic chair",
      "High-speed fiber WiFi (100+ Mbps)",
      "Private bathroom",
      "Mountain views for inspiration",
      "Weekly rates available",
    ],
    benefits:
      "Balance work and adventure. Start your day with sunrise yoga, focus during golden hours, explore in the afternoon.",
  },
];

const Accommodation = () => {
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
              Your Mountain Home
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Accommodation
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From cozy dorms to romantic retreats, find your perfect space to 
              rest, dream, and wake up to mountain views.
            </p>
            <div className="divider-line" />
          </motion.div>
        </div>
      </section>

      {/* Room Cards */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto space-y-24">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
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
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <room.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">
                      {room.subtitle}
                    </p>
                    <h2 className="font-serif text-3xl text-foreground">
                      {room.title}
                    </h2>
                  </div>
                </div>

                <p className="font-serif text-2xl text-primary">{room.price}</p>

                <p className="text-muted-foreground leading-relaxed italic">
                  "{room.benefits}"
                </p>

                <ul className="space-y-3">
                  {room.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <Star className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild size="lg">
                  <Link to="/contact">Reserve This Room</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              All Stays Include
            </h2>
            <div className="divider-line" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Homemade Breakfast",
              "Mountain Views",
              "Free WiFi",
              "Hot Showers",
              "Rooftop Terrace",
              "Local Guides",
              "Tea & Coffee",
              "Library Corner",
            ].map((amenity, index) => (
              <motion.div
                key={amenity}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-card p-6 rounded-xl text-center border border-border/50"
              >
                <p className="font-medium text-foreground">{amenity}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Accommodation;
