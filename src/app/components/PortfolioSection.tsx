import { motion } from "motion/react";
import { ArrowUpRight, TrendingUp, Target, Zap, Clock } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [hasStarted, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

const caseStudies = [
  {
    icon: TrendingUp,
    metric: "+347%",
    metricEnd: 347,
    metricPrefix: "+",
    metricSuffix: "%",
    title: "Engagement Instagram",
    client: "PME Restauration — Nimes",
    description:
      "Strategie contenu + Reels + Hashtags locaux. Passage de 200 a 2400 interactions/mois en 3 mois.",
    tags: ["Instagram", "Contenu", "Local"],
    color: "#3B82F6",
  },
  {
    icon: Target,
    metric: "Top 1",
    metricEnd: 1,
    metricPrefix: "Top ",
    metricSuffix: "",
    title: "Google Agence SMM Aix",
    client: "Clever Agency — Resultats internes",
    description:
      "SEO semantique + contenu pilier + backlinks locaux. Position 1 Google en 4 mois sur requete principale.",
    tags: ["SEO", "Google", "Local"],
    color: "#10B981",
  },
  {
    icon: Zap,
    metric: "x4 ROI",
    metricEnd: 4,
    metricPrefix: "x",
    metricSuffix: " ROI",
    title: "Campagne TikTok Ads",
    client: "E-commerce Mode — Montpellier",
    description:
      "Campagne TikTok Spark Ads ciblant 18-35 ans. ROAS x4 sur 30 jours, +1200 conversions.",
    tags: ["TikTok", "Ads", "E-commerce"],
    color: "#F59E0B",
  },
  {
    icon: Clock,
    metric: "<1.8s",
    metricEnd: 18,
    metricPrefix: "<1.",
    metricSuffix: "s",
    title: "Site Ultra-Rapide",
    client: "Cabinet Conseil — Aix-en-Provence",
    description:
      "Site vitrine WordPress optimise : LCP 1.2s, CLS 0.02. Score PageSpeed 98/100. +45% de leads.",
    tags: ["WordPress", "Performance", "SEO"],
    color: "#8B5CF6",
  },
];

const globalStats = [
  { label: "Clients satisfaits", value: 50, suffix: "+", prefix: "" },
  { label: "ROI moyen", value: 300, suffix: "%", prefix: "+" },
  { label: "Projets livres", value: 120, suffix: "+", prefix: "" },
  { label: "Annees d'experience", value: 5, suffix: "+", prefix: "" },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-white">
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
            Portfolio et Resultats
          </span>
          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            }}
          >
            Des resultats concrets et mesurables
          </h2>
          <p className="text-gray-500" style={{ fontSize: "1.05rem" }}>
            Etudes de cas reelles avec preuves chiffrees. Transparence totale
            sur nos performances.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {globalStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#1E40AF] cursor-default"
            >
              <div
                className="text-[#FCD34D] mb-1"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                }}
              >
                <AnimatedCounter
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-white/70 text-[0.85rem]">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${study.color}15` }}
                >
                  <study.icon
                    className="w-6 h-6"
                    style={{ color: study.color }}
                  />
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-[#3B82F6] transition-colors" />
              </div>

              <div
                className="mb-2"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: "2rem",
                  color: study.color,
                }}
              >
                {study.metric}
              </div>

              <h3
                className="text-[#0F172A] mb-1"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                }}
              >
                {study.title}
              </h3>
              <p
                className="text-gray-400 text-[0.8rem] mb-3"
                style={{ fontWeight: 500 }}
              >
                {study.client}
              </p>
              <p
                className="text-gray-500 mb-4"
                style={{ fontSize: "0.9rem", lineHeight: 1.7 }}
              >
                {study.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-gray-50 text-gray-500 text-[0.75rem] border border-gray-100"
                    style={{ fontWeight: 500 }}
                  >
                    {tag}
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
