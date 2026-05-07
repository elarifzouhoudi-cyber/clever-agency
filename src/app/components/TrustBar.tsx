import { motion } from "motion/react";
import {
  UtensilsCrossed,
  Car,
  ShoppingBag,
  Dumbbell,
  Building2,
  Cpu,
  Scissors,
  Wine,
} from "lucide-react";

const clients = [
  { name: "Restaurant Le Provencal", icon: UtensilsCrossed, color: "#EF4444" },
  { name: "Auto Nimes Pro", icon: Car, color: "#3B82F6" },
  { name: "Boutique Mode Aix", icon: ShoppingBag, color: "#8B5CF6" },
  { name: "Fitness Lab 13", icon: Dumbbell, color: "#10B981" },
  { name: "Immobilier Occitanie", icon: Building2, color: "#F59E0B" },
  { name: "Tech Start Montpellier", icon: Cpu, color: "#06B6D4" },
  { name: "Salon Beaute Nimes", icon: Scissors, color: "#EC4899" },
  { name: "Cave Vins Provence", icon: Wine, color: "#7C3AED" },
];

export function TrustBar() {
  return (
    <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p
          className="text-center text-gray-400 text-[0.85rem] mb-8 tracking-widest uppercase"
          style={{ fontWeight: 600 }}
        >
          Ils nous font confiance
        </p>
        <div className="relative">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 whitespace-nowrap"
          >
            {[...clients, ...clients].map((client, i) => {
              const Icon = client.icon;
              return (
                <div
                  key={`${client.name}-${i}`}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-50 border border-gray-100 shrink-0"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${client.color}15` }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: client.color }}
                    />
                  </div>
                  <span
                    className="text-gray-600 text-[0.875rem]"
                    style={{ fontWeight: 500 }}
                  >
                    {client.name}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
