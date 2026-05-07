import { motion } from "motion/react";
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Telephone",
    value: "06.25.56.35.47",
    href: "tel:0625563547",
    color: "#3B82F6",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@cleveragency.fr",
    href: "mailto:contact@cleveragency.fr",
    color: "#10B981",
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "Avenue Louis Amouriq, 13290 Aix-en-Provence",
    href: "https://maps.google.com/?q=Avenue+Louis+Amouriq+13290+Aix-en-Provence",
    color: "#F59E0B",
  },
  {
    icon: Clock,
    label: "Horaires",
    value: "Lun-Ven : 9h-18h | Sam : sur RDV",
    href: undefined,
    color: "#8B5CF6",
  },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span
            className="text-[#3B82F6] text-[0.85rem] tracking-widest uppercase mb-3 block"
            style={{ fontWeight: 600 }}
          >
            Contactez-nous
          </span>
          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            }}
          >
            Demarrons votre projet ensemble
          </h2>
          <p className="text-gray-500" style={{ fontSize: "1.05rem" }}>
            Appel decouverte gratuit de 30 minutes. Reponse garantie sous 24h.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-5"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${info.color}15` }}
                >
                  <info.icon
                    className="w-5 h-5"
                    style={{ color: info.color }}
                  />
                </div>
                <div>
                  <div
                    className="text-gray-400 text-[0.8rem] mb-0.5"
                    style={{ fontWeight: 500 }}
                  >
                    {info.label}
                  </div>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-[#0F172A] text-[0.9rem] hover:text-[#3B82F6] transition-colors"
                      style={{ fontWeight: 600 }}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <span
                      className="text-[#0F172A] text-[0.9rem]"
                      style={{ fontWeight: 600 }}
                    >
                      {info.value}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-xl overflow-hidden border border-gray-100 h-48 bg-gradient-to-br from-[#1E3A8A]/5 to-[#3B82F6]/10 flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MapPin className="w-8 h-8 text-[#3B82F6]/40 mx-auto mb-2" />
                </motion.div>
                <p className="text-gray-400 text-[0.85rem]">
                  Aix-en-Provence, 13290
                </p>
                <p className="text-gray-400 text-[0.75rem]">Occitanie, France</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 rounded-2xl bg-[#10B981]/5 border border-[#10B981]/20"
              >
                <CheckCircle2 className="w-16 h-16 text-[#10B981] mb-4" />
                <h3
                  className="text-[#0F172A] mb-2"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.5rem",
                  }}
                >
                  Demande envoyee !
                </h3>
                <p className="text-gray-500">
                  Nous vous recontactons sous 24h maximum. Merci pour votre
                  confiance !
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className="block text-[0.85rem] text-gray-600 mb-2"
                      style={{ fontWeight: 500 }}
                    >
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Jean Dupont"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[0.925rem] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#3B82F6] transition-all"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-[0.85rem] text-gray-600 mb-2"
                      style={{ fontWeight: 500 }}
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="jean@entreprise.fr"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[0.925rem] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#3B82F6] transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className="block text-[0.85rem] text-gray-600 mb-2"
                      style={{ fontWeight: 500 }}
                    >
                      Telephone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="06 XX XX XX XX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[0.925rem] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#3B82F6] transition-all"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-[0.85rem] text-gray-600 mb-2"
                      style={{ fontWeight: 500 }}
                    >
                      Prestation souhaitee
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[0.925rem] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#3B82F6] transition-all"
                    >
                      <option value="">Selectionnez...</option>
                      <option value="smm">Social Media Marketing</option>
                      <option value="site">Creation de Site Internet</option>
                      <option value="design">Flyer et Design Graphique</option>
                      <option value="seo">SEO / Referencement</option>
                      <option value="ads">Publicite SEA / Ads</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    className="block text-[0.85rem] text-gray-600 mb-2"
                    style={{ fontWeight: 500 }}
                  >
                    Decrivez votre projet *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Parlez-nous de votre entreprise, vos objectifs, votre budget..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[0.925rem] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#3B82F6] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#1E40AF] text-white text-[1rem] flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#1E3A8A]/20 transition-all hover:scale-[1.01]"
                  style={{ fontWeight: 700 }}
                >
                  <Send className="w-5 h-5" />
                  Demander Mon Devis Gratuit
                </button>

                <p className="text-center text-gray-400 text-[0.8rem]">
                  Reponse garantie sous 24h. Aucun engagement.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
