import { motion } from "motion/react";
import { MessageSquare, Lightbulb, Rocket, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Audit et Decouverte",
    description:
      "Appel strategique gratuit de 30min. Analyse de votre presence digitale, vos objectifs et votre marche.",
    color: "#3B82F6",
  },
  {
    icon: Lightbulb,
    step: "02",
    title: "Strategie Sur Mesure",
    description:
      "Plan d'action detaille : choix des canaux, calendrier editorial, KPIs cibles. Valide ensemble.",
    color: "#F59E0B",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Execution et Creation",
    description:
      "Mise en oeuvre agile : creation contenu, mise en ligne, campagnes. Iterations rapides.",
    color: "#10B981",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Suivi et Optimisation",
    description:
      "Reporting mensuel transparent. Optimisation continue basee sur les donnees. ROI mesure.",
    color: "#8B5CF6",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-[#F8FAFC]">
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
            Notre Processus
          </span>
          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            }}
          >
            4 etapes vers votre succes digital
          </h2>
          <p className="text-gray-500" style={{ fontSize: "1.05rem" }}>
            Une methode eprouvee pour des resultats previsibles et durables.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
            className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#3B82F6] via-[#F59E0B] to-[#8B5CF6] opacity-20 origin-left"
          />

          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="relative bg-white rounded-2xl p-7 border border-gray-100 text-center hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.15, type: "spring", stiffness: 300 }}
                className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[0.75rem] text-white"
                style={{ backgroundColor: step.color, fontWeight: 700 }}
              >
                {step.step}
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5, ease: "easeInOut" }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 mt-3"
                style={{ backgroundColor: `${step.color}10` }}
              >
                <step.icon
                  className="w-8 h-8"
                  style={{ color: step.color }}
                />
              </motion.div>

              <h3
                className="text-[#0F172A] mb-3"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                }}
              >
                {step.title}
              </h3>
              <p
                className="text-gray-500"
                style={{ fontSize: "0.9rem", lineHeight: 1.7 }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
