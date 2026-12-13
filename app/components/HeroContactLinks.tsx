import { Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';

export default function HeroContactLinks() {
  return (
    <nav className="jrv2-hero-contacts" aria-label="Direct contact options">
      <a href="https://www.linkedin.com/in/bonvallite/">
        <Linkedin size={17} aria-hidden="true" />
        LinkedIn
      </a>
      <a
        href="https://api.whatsapp.com/send?phone=639075480000&text=Hi%20JR%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp — message me about a project (opens in a new tab)"
      >
        <MessageCircle size={17} aria-hidden="true" />
        WhatsApp
      </a>
      <a href="mailto:hello@jrvallite.com" aria-label="Email hello@jrvallite.com">
        <Mail size={17} aria-hidden="true" />
        Email
      </a>
      <a href="tel:+639075480000" aria-label="Phone +63 907 548 0000">
        <Phone size={17} aria-hidden="true" />
        Phone
      </a>
    </nav>
  );
}
