import { Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';

export default function HeroContactLinks({ preview }: { preview: boolean }) {
  return (
    <nav className="jrv2-hero-contacts" aria-label="Direct contact options" data-preview={preview || undefined}>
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
      {/* Keep the call position in previews until the public number is confirmed. */}
      {preview && (
        <span className="jrv2-hero-contact-placeholder">
          <Phone size={17} aria-hidden="true" />
          <span>Phone<span className="sr-only"> (number pending)</span></span>
        </span>
      )}
    </nav>
  );
}
