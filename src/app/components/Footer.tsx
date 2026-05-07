import { motion } from "motion/react";
import {
  Zap,
  Instagram,
  Linkedin,
  Facebook,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const footerLinks = {
  prestations: [
    { label: "Social Media Marketing", href: "#services" },
    { label: "Creation Site Internet", href: "#services" },
    { label: "Design Graphique", href: "#services" },
    { label: "SEO Semantique", href: "#services" },
    { label: "Publicite Ads", href: "#services" },
  ],
  agence: [
    { label: "A Propos", href: "#home" },
    { label: "Notre Processus", href: "#process" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Temoignages", href: "#testimonials" },
    { label: "Blog", href: "#blog" },
  ],
  ressources: [
    { label: "Guide SMM 2026", href: "#blog" },
    { label: "FAQ", href: "#faq" },
    { label: "Mentions Legales", href: "#" },
    { label: "CGV", href: "#" },
    { label: "Politique de Confidentialite", href: "#" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export function Footer() {
  const scrollTo = (href: string) => {
    if (href === "#") return;
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#FCD34D]" />
              </div>
              <span
                className="text-[1.25rem] tracking-tight"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                }}
              >
                Clever Agency
              </span>
            </div>
            <p
              className="text-gray-400 mb-6 max-w-sm"
              style={{ fontSize: "0.9rem", lineHeight: 1.7 }}
            >
              Agence de Social Media Marketing et digital a Aix-en-Provence.
              Nous aidons les PME d'Occitanie a dominer leur marche en ligne.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-400 text-[0.85rem]">
                <MapPin className="w-4 h-4 text-[#3B82F6]" />
                Avenue Louis Amouriq, 13290 Aix-en-Provence
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-[0.85rem]">
                <Phone className="w-4 h-4 text-[#3B82F6]" />
                <a href="tel:0625563547" className="hover:text-white transition-colors">
                  06.25.56.35.47
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-[0.85rem]">
                <Mail className="w-4 h-4 text-[#3B82F6]" />
                <a
                  href="mailto:contact@cleveragency.fr"
                  className="hover:text-white transition-colors"
                >
                  contact@cleveragency.fr
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#3B82F6] hover:border-[#3B82F6] transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4
              className="text-white mb-5 text-[0.9rem]"
              style={{ fontWeight: 700 }}
            >
              Prestations
            </h4>
            <ul className="space-y-3">
              {footerLinks.prestations.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-gray-400 text-[0.85rem] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4
              className="text-white mb-5 text-[0.9rem]"
              style={{ fontWeight: 700 }}
            >
              Agence
            </h4>
            <ul className="space-y-3">
              {footerLinks.agence.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-gray-400 text-[0.85rem] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4
              className="text-white mb-5 text-[0.9rem]"
              style={{ fontWeight: 700 }}
            >
              Ressources
            </h4>
            <ul className="space-y-3">
              {footerLinks.ressources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-gray-400 text-[0.85rem] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-[0.8rem]">
            &copy; 2026 Clever Agency -- Agence Digital Aix-en-Provence. Tous
            droits reserves.
          </p>
          <p className="text-gray-600 text-[0.75rem]">
            SIRET : XXX XXX XXX XXXXX | Aix-en-Provence, France
          </p>
        </div>
      </div>
    </footer>
  );
}
