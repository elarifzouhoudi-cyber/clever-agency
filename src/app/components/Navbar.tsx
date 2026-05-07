import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Accueil" },
  { href: "#services", label: "Prestations" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#process", label: "Processus" },
  { href: "#testimonials", label: "Avis" },
  { href: "#faq", label: "FAQ" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#home");
            }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#FCD34D]" />
            </div>
            <span
              className={`text-[1.25rem] tracking-tight transition-colors duration-300 ${
                isScrolled ? "text-[#1E3A8A]" : "text-white"
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
            >
              Clever Agency
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={`text-[0.875rem] transition-colors duration-200 hover:text-[#3B82F6] ${
                  isScrolled ? "text-gray-700" : "text-white/90"
                }`}
                style={{ fontWeight: 500 }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:0625563547"
              className="ml-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] text-[#1E3A8A] text-[0.875rem] transition-transform hover:scale-105 shadow-lg"
              style={{ fontWeight: 700 }}
            >
              06.25.56.35.47
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-[#1E3A8A]" : "text-white"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-[#1E3A8A]" : "text-white"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-xl"
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-[#1E3A8A]/5 hover:text-[#1E3A8A] transition-colors"
                style={{ fontWeight: 500 }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:0625563547"
              className="block text-center mt-3 px-5 py-3 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] text-[#1E3A8A]"
              style={{ fontWeight: 700 }}
            >
              Appeler : 06.25.56.35.47
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
