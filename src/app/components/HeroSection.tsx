import { motion } from "motion/react";
import { ArrowRight, Star, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const heroImage =
  "https://images.unsplash.com/photo-1542744094-24638eff58bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZyUyMHN0cmF0ZWd5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDkzOTM1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const trustPoints = [
  "+300% ROI garanti",
  "Top 1 Google local",
  "+50 clients actifs",
];

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F1B3D] via-[#1E3A8A] to-[#1E40AF]" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-72 h-72 bg-[#3B82F6]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-[#FCD34D]/10 rounded-full blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
            >
              <Star className="w-4 h-4 text-[#FCD34D] fill-[#FCD34D]" />
              <span className="text-white/90 text-[0.85rem]" style={{ fontWeight: 500 }}>
                Agence N1 Aix-en-Provence et Nimes
              </span>
            </motion.div>

            <h1
              className="text-white mb-6"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)",
                lineHeight: 1.1,
              }}
            >
              Boostez votre{" "}
              <span className="bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] bg-clip-text text-transparent">
                visibilite digitale
              </span>{" "}
              avec le Social Media Marketing
            </h1>

            <p
              className="text-white/80 mb-8 max-w-lg"
              style={{ fontSize: "1.15rem", lineHeight: 1.7 }}
            >
              Clever Agency transforme votre presence en ligne en machine a
              leads. Creation de sites, SMM, design flyer -- des resultats
              chiffres pour les PME d'Occitanie.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {trustPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-white/90"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#34D399]" />
                  <span className="text-[0.9rem]" style={{ fontWeight: 500 }}>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("#contact")}
                className="group px-8 py-4 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] text-[#1E3A8A] text-[1.05rem] transition-all hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/25 flex items-center gap-2"
                style={{ fontWeight: 700 }}
              >
                Devis Gratuit
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:0625563547"
                className="px-8 py-4 rounded-full border-2 border-white/30 text-white text-[1.05rem] hover:bg-white/10 transition-all flex items-center gap-2"
                style={{ fontWeight: 600 }}
              >
                06.25.56.35.47
              </a>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30">
              <ImageWithFallback
                src={heroImage}
                alt="Clever Agency - Social Media Marketing Workspace"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/40 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{ delay: 1, y: { delay: 1.5, duration: 3, repeat: Infinity, ease: "easeInOut" } }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl"
            >
              <div className="text-[#1E3A8A] text-[1.75rem]" style={{ fontWeight: 800 }}>+347%</div>
              <div className="text-gray-500 text-[0.85rem]">Engagement moyen</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: [0, 8, 0] }}
              transition={{ delay: 1.2, y: { delay: 1.8, duration: 3.5, repeat: Infinity, ease: "easeInOut" } }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#34D399]/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[#34D399]" />
              </div>
              <div>
                <div className="text-[0.8rem] text-gray-500">Google Rank</div>
                <div className="text-[#1E3A8A]" style={{ fontWeight: 700 }}>Top 1</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  );
}
