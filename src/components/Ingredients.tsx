import { motion } from "framer-motion";
import { useState } from "react";
import rosemary from "@/assets/rosemary.png";
import onion from "@/assets/onion.png";
import aloe from "@/assets/aloe.png";
import fenugreek from "@/assets/fenugreek.png";
import bayleaf from "@/assets/bayleaf.png";
import sulphur from "@/assets/sulphur.png";

const ingredients = [
  { name: "Rosemary", img: rosemary, benefit: "Stimulates scalp circulation and proven to support hair regrowth." },
  { name: "Onion", img: onion, benefit: "Rich in sulfur — strengthens follicles and reduces breakage." },
  { name: "Aloe Vera", img: aloe, benefit: "Deeply hydrates the scalp and soothes irritation & dandruff." },
  { name: "Fenugreek", img: fenugreek, benefit: "Loaded with proteins and lecithin to nourish and thicken hair." },
  { name: "Bay Leaf", img: bayleaf, benefit: "Antifungal and antioxidant — protects scalp health naturally." },
  { name: "Sulphur", img: sulphur, benefit: "Essential mineral that builds keratin for stronger, shinier hair." },
];

export function Ingredients() {
  const [active, setActive] = useState(0);
  return (
    <section id="ingredients" className="py-24 px-6 gradient-cream relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full radial-glow opacity-50" />
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full radial-glow opacity-50" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Sacred Botanicals</div>
          <h2 className="text-4xl md:text-6xl font-light">
            Six Ingredients,<br /><span className="italic gradient-text-gold font-medium">Endless Power</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Grid */}
          <div className="grid grid-cols-3 gap-5">
            {ingredients.map((ing, i) => (
              <motion.button
                key={ing.name}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className={`relative aspect-square rounded-3xl p-4 transition-all ${
                  active === i ? "glass shadow-luxury scale-105" : "glass-dark hover:shadow-soft"
                }`}
              >
                <motion.img
                  src={ing.img}
                  alt={ing.name}
                  loading="lazy"
                  className="w-full h-full object-contain"
                  animate={active === i ? { rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 2, repeat: active === i ? Infinity : 0 }}
                />
                <div className={`absolute inset-x-0 bottom-2 text-center text-xs font-medium ${active === i ? "text-gold" : "text-muted-foreground"}`}>
                  {ing.name}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Detail */}
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-10 shadow-luxury"
          >
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Featured Ingredient</div>
            <h3 className="text-4xl font-display font-semibold mb-4">{ingredients[active].name}</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">{ingredients[active].benefit}</p>
            <div className="flex items-center gap-2 text-sm text-herb">
              <span>✦</span> Cold-pressed and sourced ethically
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
