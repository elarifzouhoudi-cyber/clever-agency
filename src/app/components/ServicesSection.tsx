import { motion } from "motion/react";
import {
  Globe,
  Palette,
  Share2,
  Search,
  TrendingUp,
  Mail,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Creation de Site Internet",
    description:
      "Sites vitrine et e-commerce WordPress/Shopify. Mobile-first, optimises SEO, temps de chargement < 2s. Top Google en 6 mois garanti.",
    features: ["WordPress / Shopify", "Mobile-first", "SEO integre"],
    color: "#3B82F6",
    bgColor: "#EFF6FF",
  },
  {
    icon: Palette,
    title: "Flyer et Design Graphique",
    description:
      "Identite visuelle complete, branding premium, visuels pour reseaux sociaux, supports print impactants.",
    features: ["Branding complet", "Print et digital", "Charte graphique"],
    color: "#8B5CF6",
    bgColor: "#F5F3FF",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Strategie SMM complete : Instagram, LinkedIn, TikTok, Facebook. Creation de contenu, engagement, croissance organique et payante.",
    features: ["Instagram / TikTok", "LinkedIn B2B", "Contenu premium"],
    color: "#F59E0B",
    bgColor: "#FFFBEB",
  },
  {
    icon: Search,
    title: "SEO Semantique et Local",
    description:
      "Referencement naturel avance : maillage interne, cocon semantique, Google Business Profile, citations locales.",
    features: ["SEO local", "Cocon semantique", "Google Business"],
    color: "#10B981",
    bgColor: "#ECFDF5",
  },
  {
    icon: TrendingUp,
    title: "Publicite SEA et Ads",
    description:
      "Google Ads, Meta Ads, TikTok Ads. Campagnes ROI-driven avec tracking avance et optimisation continue.",
    features: ["Google Ads", "Meta Ads", "ROI tracking"],
    color: "#EF4444",
    bgColor: "#FEF2F2",
  },
  {
    icon: Mail,
    title: "Email Marketing et Automation",
    description:
      "Sequences automatisees, newsletters engageantes, nurturing leads. Conversion optimisee a chaque etape.",
    features: ["Automation", "Newsletters", "Lead nurturing"],
    color: "#06B6D4",
    bgColor: "#ECFEFF",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-[#F8FAFC]">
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
            Nos Prestations
          </span>
          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            }}
          >
            Des solutions digitales sur mesure
          </h2>
          <p className="text-gray-500" style={{ fontSize: "1.05rem" }}>
            Chaque prestation est pensee pour maximiser votre ROI et votre
            visibilite en ligne.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-2xl p-7 border border-gray-100 hover:border-transparent hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: service.bgColor }}
              >
                <service.icon
                  className="w-7 h-7"
                  style={{ color: service.color }}
                />
              </motion.div>

              <h3
                className="text-[#0F172A] mb-3"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.15rem",
                }}
              >
                {service.title}
              </h3>

              <p
                className="text-gray-500 mb-5"
                style={{ fontSize: "0.925rem", lineHeight: 1.7 }}
              >
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 rounded-full text-[0.75rem] border border-gray-100"
                    style={{
                      color: service.color,
                      backgroundColor: service.bgColor,
                      fontWeight: 500,
                    }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
