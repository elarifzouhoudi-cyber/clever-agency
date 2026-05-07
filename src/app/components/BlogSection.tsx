import { motion } from "motion/react";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const articles = [
  {
    image:
      "https://images.unsplash.com/photo-1542744094-24638eff58bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZyUyMHN0cmF0ZWd5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDkzOTM1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "SMM",
    title: "Strategie TikTok 2026 : Guide Complet pour PME Occitanie",
    excerpt:
      "Decouvrez comment exploiter TikTok pour votre entreprise locale. Algorithme, formats, et astuces pour un ROI maximal.",
    date: "10 Fev 2026",
    readTime: "8 min",
  },
  {
    image:
      "https://images.unsplash.com/photo-1682056598904-9aa7ea5e8991?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBjcmVhdGl2ZSUyMHN0dWRpbyUyMGxhcHRvcHxlbnwxfHx8fDE3NzA5MzkzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "SEO",
    title: "SEO Local Nimes et Aix-en-Provence : Dominez Google en 2026",
    excerpt:
      "Les 10 actions incontournables pour apparaitre en Top 3 Google Maps et resultats organiques dans votre ville.",
    date: "5 Fev 2026",
    readTime: "12 min",
  },
  {
    image:
      "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkaWdpdGFsJTIwbWFya2V0aW5nJTIwYWdlbmN5JTIwb2ZmaWNlJTIwdGVhbXxlbnwxfHx8fDE3NzA4ODQ0MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Design",
    title: "Creer un Flyer Qui Convertit : Les Regles d'Or du Design Print",
    excerpt:
      "Hierarchie visuelle, choix typographiques, CTA print : tout pour un support marketing performant.",
    date: "1 Fev 2026",
    readTime: "6 min",
  },
];

const categoryColors: Record<string, string> = {
  SMM: "#3B82F6",
  SEO: "#10B981",
  Design: "#8B5CF6",
};

export function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-[#F8FAFC]">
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
            Blog et Ressources
          </span>
          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            }}
          >
            Guides gratuits et actualites digital
          </h2>
          <p className="text-gray-500" style={{ fontSize: "1.05rem" }}>
            Contenus experts mis a jour chaque semaine. Strategies actionnables
            pour votre croissance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span
                    className="px-3 py-1 rounded-full text-white text-[0.75rem]"
                    style={{
                      backgroundColor:
                        categoryColors[article.category] || "#3B82F6",
                      fontWeight: 600,
                    }}
                  >
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-gray-400 text-[0.8rem] mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </div>
                </div>

                <h3
                  className="text-[#0F172A] mb-3 group-hover:text-[#3B82F6] transition-colors"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: "1.05rem",
                    lineHeight: 1.4,
                  }}
                >
                  {article.title}
                </h3>
                <p
                  className="text-gray-500 mb-4"
                  style={{ fontSize: "0.875rem", lineHeight: 1.7 }}
                >
                  {article.excerpt}
                </p>

                <div className="flex items-center gap-1 text-[#3B82F6] text-[0.85rem]" style={{ fontWeight: 600 }}>
                  Lire l'article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-[#1E3A8A] to-[#1E40AF] rounded-2xl p-8 sm:p-10 text-white">
            <div className="text-left">
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                }}
              >
                Guide Gratuit : Strategie SMM 2026
              </h3>
              <p className="text-white/70 text-[0.9rem] mt-1">
                50 pages de strategies actionnables pour PME. Telechargement
                immediat.
              </p>
            </div>
            <button
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="shrink-0 px-6 py-3 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] text-[#1E3A8A] transition-transform hover:scale-105"
              style={{ fontWeight: 700, fontSize: "0.95rem" }}
            >
              Telecharger Gratuitement
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
