import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    question:
      "Combien coute une prestation de Social Media Marketing ?",
    answer:
      "Chaque prestation est entierement personnalisee en fonction de votre strategie, vos objectifs et votre secteur d'activite. Le tarif depend du nombre de reseaux sociaux a gerer, de la frequence de publication, du type de contenu et de votre zone geographique (Aix-en-Provence, Nimes, Occitanie). Contactez-nous pour un devis gratuit et sur mesure sous 24h.",
  },
  {
    question:
      "En combien de temps voit-on des resultats concrets ?",
    answer:
      "Pour le SMM, les premiers resultats apparaissent generalement sous 4 a 6 semaines (engagement, portee). Pour le SEO, comptez 3 a 6 mois pour un positionnement Top 3 sur vos mots-cles locaux. Nous fournissons des rapports mensuels detailles.",
  },
  {
    question:
      "Travaillez-vous uniquement a Aix-en-Provence et Nimes ?",
    answer:
      "Nous sommes bases a Aix-en-Provence (13290) mais nous accompagnons des clients dans toute la France. Nos prestations sont 100% realisables a distance avec suivi en visio.",
  },
  {
    question:
      "Quelle est la difference entre SMM et SEA ?",
    answer:
      "Le SMM (Social Media Marketing) se concentre sur la croissance organique et payante via les reseaux sociaux (Instagram, TikTok, LinkedIn). Le SEA (Search Engine Advertising) designe la publicite payante sur les moteurs de recherche (Google Ads). Nous proposons les deux.",
  },
  {
    question:
      "Proposez-vous la creation de sites internet ?",
    answer:
      "Oui ! Nous creons des sites vitrine et e-commerce sur WordPress et Shopify, optimises SEO des la conception : temps de chargement < 2s, mobile-first, schema.org, maillage interne. Chaque site est un outil de conversion.",
  },
  {
    question: "Comment se deroule la collaboration ?",
    answer:
      "1) Appel decouverte gratuit (30min). 2) Proposition strategie + devis. 3) Validation et lancement. 4) Execution avec points hebdomadaires. 5) Reporting mensuel et optimisation. Communication via WhatsApp, email ou visio selon votre preference.",
  },
];

function FaqItem({
  faq,
  isOpen,
  onClick,
}: {
  faq: { question: string; answer: string };
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={`border rounded-xl transition-all duration-300 ${
        isOpen
          ? "border-[#3B82F6]/30 bg-[#3B82F6]/5 shadow-sm"
          : "border-gray-100 bg-white hover:border-gray-200"
      }`}
    >
      <button
        onClick={onClick}
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
      >
        <span
          className={`text-[0.95rem] transition-colors ${
            isOpen ? "text-[#1E3A8A]" : "text-[#0F172A]"
          }`}
          style={{ fontWeight: 600 }}
        >
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown
            className={`w-5 h-5 shrink-0 ${
              isOpen ? "text-[#3B82F6]" : "text-gray-400"
            }`}
          />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p
              className="px-6 pb-5 text-gray-500"
              style={{ fontSize: "0.925rem", lineHeight: 1.8 }}
            >
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-5">
            <MessageCircleQuestion className="w-7 h-7 text-[#3B82F6]" />
          </div>
          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            }}
          >
            Questions frequentes
          </h2>
          <p className="text-gray-500" style={{ fontSize: "1.05rem" }}>
            Tout ce que vous devez savoir avant de travailler avec Clever
            Agency.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <FaqItem
                faq={faq}
                isOpen={openIndex === index}
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
