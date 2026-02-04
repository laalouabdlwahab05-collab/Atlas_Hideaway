import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CONTACT } from "@/config";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dates: "",
    guests: "",
    roomType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours. Shukran!",
    });
    setFormData({
      name: "",
      email: "",
      dates: "",
      guests: "",
      roomType: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello! I'm interested in booking a stay at Atlas Hideaway."
    );
    window.open(`https://wa.me/${CONTACT.whatsappNumber}?text=${message}`, "_blank");
  };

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
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Contact & Booking
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Ready to escape to the mountains? Send us a message or reach out
              on WhatsApp. We respond within 24 hours.
            </p>
            <div className="divider-line" />
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-serif text-3xl text-foreground mb-6">
                  Reach Out
                </h2>
                <div className="space-y-6">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{CONTACT.email}</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${CONTACT.phoneLink}`}
                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{CONTACT.phoneDisplay}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">
                        {CONTACT.address.line1}
                        <br />
                        {CONTACT.address.line2}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Escape to nature
                        <br />
                        Transfer service available
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-card p-8 rounded-2xl border border-border/50">
                <h3 className="font-serif text-xl text-foreground mb-4">
                  Quick Response via WhatsApp
                </h3>
                <p className="text-muted-foreground mb-6">
                  For fast replies and easy booking, message us directly on WhatsApp.
                  We're usually online and happy to answer any questions.
                </p>
                <Button
                  onClick={openWhatsApp}
                  variant="whatsapp"
                  size="lg"
                  className="w-full"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </Button>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-card p-8 md:p-10 rounded-2xl border border-border/50">
                <h2 className="font-serif text-2xl text-foreground mb-6">
                  Book Your Stay
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="dates">Preferred Dates</Label>
                      <Input
                        id="dates"
                        name="dates"
                        value={formData.dates}
                        onChange={handleChange}
                        placeholder="e.g., March 15-22, 2025"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guests">Number of Guests</Label>
                      <Input
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        placeholder="2"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="roomType">Room Type</Label>
                    <select
                      id="roomType"
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select a room type</option>
                      <option value="dorm">Shared Dorm (Backpackers)</option>
                      <option value="private">Private Room (Couples)</option>
                      <option value="nomad">Nomad Suite (Digital Nomads)</option>
                      <option value="unsure">Not sure yet</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your trip, any special requests, or questions you have..."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Send Booking Request
                  </Button>

                  <p className="text-muted-foreground text-sm text-center">
                    We'll respond within 24 hours with availability and next steps.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-[400px] bg-secondary/50 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <MapPin className="w-12 h-12 text-primary mx-auto" />
            <p className="font-serif text-2xl text-foreground">
              {CONTACT.address.line1}, {CONTACT.address.line2}
            </p>
            <p className="text-muted-foreground">
              Latitude: {CONTACT.address.coordinates.lat}° N, Longitude: {CONTACT.address.coordinates.lng}° W
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
