import { Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';

export default function HeroContactLinks({ preview }: { preview: boolean }) {
  return (
    <nav className="jrv2-hero-contacts" aria-label="Direct contact options" data-preview={preview || undefined}>
      <a href="https://www.linkedin.com/in/bonvallite/">
        <Linkedin size={17} aria-hidden="true" />
        LinkedIn
      </a>
      {/* Reserve the two pending channels in previews. Publish only confirmed destinations. */}
      {preview && (
        <span className="jrv2-hero-contact-placeholder">
          <MessageCircle size={17} aria-hidden="true" />
          <span>WhatsApp<span className="sr-only"> (number pending)</span></span>
        </span>
      )}
      <a href="mailto:hello@jrvallite.com" aria-label="Email hello@jrvallite.com">
        <Mail size={17} aria-hidden="true" />
        Email
      </a>
      {preview && (
        <span className="jrv2-hero-contact-placeholder">
          <Phone size={17} aria-hidden="true" />
          <span>Phone<span className="sr-only"> (number pending)</span></span>
        </span>
      )}
    </nav>
  );
}
