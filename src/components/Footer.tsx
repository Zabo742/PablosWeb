import { Heart, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-salon-espresso py-10">
      <div className="container mx-auto px-4 text-center">
        <h3 className="font-display text-2xl font-bold text-primary-foreground mb-2">
          Pablo's
        </h3>
        <p className="font-body text-primary-foreground/60 text-sm mb-4">
          Centro de Estética & Peluquería · Providencia, Santiago
        </p>
        <a
          href="https://www.instagram.com/pablos_studios/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground transition-colors text-sm font-body mb-4"
        >
          <Instagram className="w-4 h-4" />
          @pablos_studios
        </a>
        <div className="w-12 h-px bg-primary-foreground/20 mx-auto mb-4" />
        <p className="font-body text-primary-foreground/40 text-xs flex items-center justify-center gap-1">
          Hecho con <Heart className="w-3 h-3 text-salon-rose fill-salon-rose" /> para Pablo's
        </p>
      </div>
    </footer>
  );
};

export default Footer;
