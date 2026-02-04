import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { CONTACT } from "@/config";

const Footer = () => {
  return (
    <footer className="bg-earth text-cream/90">
      <div className="container-wide mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-cream">Atlas Hideaway</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              A hidden eco guesthouse in the heart of Morocco's {CONTACT.address.line1}.
              Where silence speaks and nature heals.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-cream">Explore</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/about" className="text-cream/70 hover:text-cream transition-colors text-sm">
                About Us
              </Link>
              <Link to="/accommodation" className="text-cream/70 hover:text-cream transition-colors text-sm">
                Accommodation
              </Link>
              <Link to="/experiences" className="text-cream/70 hover:text-cream transition-colors text-sm">
                Experiences
              </Link>
              <Link to="/work-stay" className="text-cream/70 hover:text-cream transition-colors text-sm">
                Work & Stay
              </Link>
              <Link to="/gallery" className="text-cream/70 hover:text-cream transition-colors text-sm">
                Gallery
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-cream">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 text-cream/70 hover:text-cream transition-colors text-sm"
              >
                <Mail size={16} />
                {CONTACT.email}
              </a>
              <a
                href={`tel:${CONTACT.phoneLink}`}
                className="flex items-center gap-2 text-cream/70 hover:text-cream transition-colors text-sm"
              >
                <Phone size={16} />
                {CONTACT.phoneDisplay}
              </a>
              <div className="flex items-start gap-2 text-cream/70 text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>{CONTACT.address.line1}, {CONTACT.address.line2}</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-cream">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href={CONTACT.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={CONTACT.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
            <p className="text-cream/50 text-xs mt-4">
              Share your journey with #AtlasHideaway
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/50 text-sm">
            © {new Date().getFullYear()} Atlas Hideaway. All rights reserved.
          </p>
          <p className="text-cream/50 text-sm">
            Crafted with love in {CONTACT.address.line2}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
