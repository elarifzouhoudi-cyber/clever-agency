import { motion } from "motion/react";
import { useState, useEffect, useCallback, useRef } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    name: "Sophie Marchand",
    role: "Gerante — Restaurant Le Provencal",
    location: "Nimes",
    image:
      "https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXQlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NzA4OTQ4MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "Clever Agency a transforme notre presence Instagram. En 3 mois, nos reservations en ligne ont augmente de 180%. Equipe reactive et resultats au rendez-vous !",
    rating: 5,
    metric: "+180% reservations",
  },
  {
    name: "Thomas Dupont",
    role: "Fondateur — Tech Start Montpellier",
    location: "Montpellier",
    image:
      "https://images.unsplash.com/photo-1769636929261-e913ed023c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzcwOTIzNTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "Le site cree par Clever Agency charge en moins de 2 secondes et nous a propulse en Top 3 Google. Un investissement qui a genere un retour x5 en 6 mois.",
    rating: 5,
    metric: "x5 ROI en 6 mois",
  },
  {
    name: "Marie Leroy",
    role: "Directrice Marketing — Immobilier Occitanie",
    location: "Aix-en-Provence",
    image:
      "https://images.unsplash.com/photo-1696765646855-fc73de62b419?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBaXgtZW4tUHJvdmVuY2UlMjBjaXR5JTIwbGFuZHNjYXBlJTIwUHJvdmVuY2V8ZW58MXx8fHwxNzcwOTM5MzU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    text: "Campagne LinkedIn B2B exceptionnelle. +320% de leads qualifies en 2 mois. Strategie claire, execution impeccable, reporting transparent. Je recommande a 100%.",
    rating: 5,
    metric: "+320% leads qualifies",
  },
];

function useBreakpoint() {
  const [bp, setBp] = useState<"sm" | "md" | "lg">("lg");

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 480) setBp("sm");
      else if (w < 768) setBp("md");
      else setBp("lg");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return bp;
}

function getCardDimensions(bp: "sm" | "md" | "lg") {
  switch (bp) {
    case "sm":
      return { width: 240, marginLeft: -120, stackHeight: 380 };
    case "md":
      return { width: 290, marginLeft: -145, stackHeight: 440 };
    case "lg":
      return { width: 340, marginLeft: -170, stackHeight: 480 };
  }
}

function getCardTransform(position: number, bp: "sm" | "md" | "lg") {
  const offsets = {
    sm: { x: 30, y: 12, rotate: 5 },
    md: { x: 42, y: 15, rotate: 6 },
    lg: { x: 55, y: 18, rotate: 6 },
  };
  const o = offsets[bp];

  switch (position) {
    case 0:
      return { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30, opacity: 1 };
    case 1:
      return {
        x: o.x,
        y: o.y,
        rotate: o.rotate,
        scale: 0.93,
        zIndex: 20,
        opacity: 0.6,
      };
    case 2:
      return {
        x: -o.x,
        y: o.y,
        rotate: -o.rotate,
        scale: 0.93,
        zIndex: 10,
        opacity: 0.6,
      };
    default:
      return { x: 0, y: 40, rotate: 0, scale: 0.85, zIndex: 0, opacity: 0 };
  }
}

function TestimonialCard({
  t,
  position,
  bp,
}: {
  t: (typeof testimonials)[0];
  position: number;
  bp: "sm" | "md" | "lg";
}) {
  const style = getCardTransform(position, bp);
  const dims = getCardDimensions(bp);
  const isFront = position === 0;
  const isSmall = bp === "sm";

  return (
    <motion.div
      animate={{
        x: style.x,
        y: style.y,
        rotate: style.rotate,
        scale: style.scale,
        opacity: style.opacity,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      style={{
        zIndex: style.zIndex,
        position: "absolute",
        left: "50%",
        marginLeft: dims.marginLeft,
        width: dims.width,
        transformOrigin: "bottom center",
        touchAction: "pan-y",
      }}
      className="select-none"
    >
      <div
        className="relative bg-white rounded-[1.25rem] overflow-hidden flex flex-col"
        style={{
          aspectRatio: "3 / 4",
          border: isFront
            ? "1px solid rgba(30,58,138,0.08)"
            : "1px solid rgba(0,0,0,0.06)",
          boxShadow: isFront
            ? "0 4px 6px rgba(30,58,138,0.04), 0 12px 24px rgba(30,58,138,0.08), 0 32px 64px rgba(30,58,138,0.06)"
            : "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        <div
          className="shrink-0"
          style={{
            height: 3,
            background:
              "linear-gradient(90deg, #1E3A8A 0%, #3B82F6 50%, #FCD34D 100%)",
          }}
        />

        <div
          className="flex flex-col h-full"
          style={{
            padding: isSmall ? "16px 18px 18px" : "24px 28px 28px",
          }}
        >
          <div className="flex items-start justify-between mb-4 shrink-0">
            <div
              className="rounded-xl flex items-center justify-center"
              style={{
                width: isSmall ? 36 : 44,
                height: isSmall ? 36 : 44,
                background:
                  "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
              }}
            >
              <Quote
                className="text-[#3B82F6]"
                style={{ width: isSmall ? 16 : 20, height: isSmall ? 16 : 20 }}
              />
            </div>
            <div className="flex gap-0.5 pt-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="text-[#FCD34D] fill-[#FCD34D]"
                  style={{
                    width: isSmall ? 13 : 16,
                    height: isSmall ? 13 : 16,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex-1 flex items-start">
            <p
              className="text-[#334155]"
              style={{
                fontSize: isSmall ? "0.78rem" : "0.92rem",
                lineHeight: 1.85,
              }}
            >
              "{t.text}"
            </p>
          </div>

          <div className="py-3 shrink-0">
            <span
              className="inline-flex rounded-lg"
              style={{
                padding: isSmall ? "4px 10px" : "6px 14px",
                fontSize: isSmall ? "0.68rem" : "0.78rem",
                fontWeight: 600,
                color: "#059669",
                background:
                  "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)",
              }}
            >
              {t.metric}
            </span>
          </div>

          <div
            className="flex items-center gap-3 pt-3 shrink-0 border-t border-gray-100"
          >
            <ImageWithFallback
              src={t.image}
              alt={t.name}
              className="rounded-full object-cover"
              style={{
                width: isSmall ? 36 : 44,
                height: isSmall ? 36 : 44,
                boxShadow:
                  "0 0 0 2px white, 0 0 0 3px rgba(59,130,246,0.15)",
              }}
            />
            <div className="min-w-0">
              <div
                className="text-[#0F172A] truncate"
                style={{
                  fontSize: isSmall ? "0.75rem" : "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                {t.name}
              </div>
              <div
                className="text-[#94A3B8] truncate mt-0.5"
                style={{ fontSize: isSmall ? "0.65rem" : "0.75rem" }}
              >
                {t.role}
              </div>
              <div
                className="text-[#CBD5E1] mt-0.5"
                style={{ fontSize: isSmall ? "0.58rem" : "0.68rem" }}
              >
                {t.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const bp = useBreakpoint();
  const dims = getCardDimensions(bp);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const swiping = useRef(false);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const pauseAutoPlay = useCallback(() => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  }, []);

  const handleArrow = (dir: number) => {
    if (dir > 0) next();
    else prev();
    pauseAutoPlay();
  };

  const goTo = (index: number) => {
    setActiveIndex(index);
    pauseAutoPlay();
  };

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    swiping.current = false;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const dx = Math.abs(e.touches[0].clientX - touchStartX.current);
    const dy = Math.abs(e.touches[0].clientY - touchStartY.current);
    if (dx > 10 && dx > dy * 1.5) {
      swiping.current = true;
    }
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!swiping.current) return;
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      const threshold = 40;
      if (dx < -threshold) {
        next();
        pauseAutoPlay();
      } else if (dx > threshold) {
        prev();
        pauseAutoPlay();
      }
    },
    [next, prev, pauseAutoPlay]
  );

  const getPosition = (index: number) =>
    (index - activeIndex + testimonials.length) % testimonials.length;

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-[#FAFBFC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-16"
        >
          <span
            className="text-[#3B82F6] text-[0.8rem] sm:text-[0.85rem] tracking-widest uppercase mb-3 block"
            style={{ fontWeight: 600 }}
          >
            Temoignages Clients
          </span>
          <h2
            className="text-[#0F172A] mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            }}
          >
            Ce que disent nos clients
          </h2>
          <p
            className="text-gray-500 px-2"
            style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.05rem)" }}
          >
            Des avis authentiques de PME d'Occitanie qui ont booste leur
            croissance avec nous.
          </p>
        </motion.div>

        <div className="relative flex flex-col items-center">
          <div
            className="relative w-full cursor-grab active:cursor-grabbing"
            style={{ height: dims.stackHeight }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {testimonials.map((t, index) => (
              <TestimonialCard
                key={t.name}
                t={t}
                position={getPosition(index)}
                bp={bp}
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#94A3B8] text-[0.72rem] mt-2 mb-4 sm:hidden text-center"
            style={{ fontWeight: 500 }}
          >
            Swipez pour naviguer
          </motion.p>

          <div className="flex items-center gap-5 sm:gap-8 mt-4 sm:mt-10">
            <button
              onClick={() => handleArrow(-1)}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-[#1E3A8A] hover:border-[#1E3A8A] hover:text-white active:bg-[#1E3A8A] active:text-white transition-all duration-300"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
              aria-label="Temoignage precedent"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  aria-label={`Aller au temoignage ${index + 1}`}
                >
                  <motion.div
                    animate={{
                      width: activeIndex === index ? 28 : 8,
                      height: 8,
                      backgroundColor:
                        activeIndex === index ? "#1E3A8A" : "#D1D5DB",
                      borderRadius: 4,
                    }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={() => handleArrow(1)}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-[#1E3A8A] hover:border-[#1E3A8A] hover:text-white active:bg-[#1E3A8A] active:text-white transition-all duration-300"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
              aria-label="Temoignage suivant"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10 sm:mt-14"
        >
          <div
            className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white border border-gray-100"
            style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
          >
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FCD34D] fill-[#FCD34D]"
                />
              ))}
            </div>
            <span
              className="text-gray-600 text-[0.78rem] sm:text-[0.9rem]"
              style={{ fontWeight: 500 }}
            >
              4.9/5 sur Google Business -- 50+ avis
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
