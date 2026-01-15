import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useState } from "react";
import heroImage from "@/assets/hero-mountains.jpg";
import courtyardImage from "@/assets/courtyard.jpg";
import workspaceImage from "@/assets/workspace.jpg";
import privateRoomImage from "@/assets/private-room.jpg";
import dormImage from "@/assets/dorm-room.jpg";
import campfireImage from "@/assets/campfire.jpg";
import hikingImage from "@/assets/hiking.jpg";
import romanticDinnerImage from "@/assets/romantic-dinner.jpg";

const images = [
  { src: heroImage, alt: "Atlas Mountains panoramic view", category: "Views" },
  { src: courtyardImage, alt: "Peaceful courtyard", category: "Spaces" },
  { src: workspaceImage, alt: "Digital nomad workspace", category: "Spaces" },
  { src: privateRoomImage, alt: "Private bedroom", category: "Rooms" },
  { src: dormImage, alt: "Shared dormitory", category: "Rooms" },
  { src: campfireImage, alt: "Evening campfire gathering", category: "Experiences" },
  { src: hikingImage, alt: "Mountain hiking trail", category: "Experiences" },
  { src: romanticDinnerImage, alt: "Romantic rooftop dinner", category: "Experiences" },
];

const categories = ["All", "Views", "Rooms", "Spaces", "Experiences"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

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
              Visual Journey
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Gallery
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A glimpse into life at Atlas Hideaway. Mountains, moments, and 
              memories waiting to be made.
            </p>
            <div className="divider-line" />
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-sans text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <p className="mt-3 text-muted-foreground text-sm text-center">
                  {image.alt}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-earth/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream hover:text-cream/80 text-3xl"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-[90vh] rounded-2xl object-contain"
          />
        </motion.div>
      )}
    </Layout>
  );
};

export default Gallery;
