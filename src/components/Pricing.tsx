import { motion } from "framer-motion";
import bottle from "@/assets/bottle.png";
import { whatsappUrl } from "@/lib/whatsapp";

export function Pricing() {
  return (
    <section id="order" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="absolute inset-0 radial-glow opacity-40" />
      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Limited Stock Offer</div>
          <h2 className="text-4xl md:text-6xl font-light">
            Claim Yours <span className="italic gradient-text-gold font-medium">Today</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative glass rounded-[2.5rem] shadow-luxury overflow-hidden gold-border"
        >
          <div className="absolute inset-0 shimmer pointer-events-none opacity-50" />
          <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
            <div className="relative flex items-center justify-center">
              <div className="absolute w-72 h-72 rounded-full radial-glow blur-2xl" />
              <motion.img
                src={bottle}
                alt="Premium Herbal Hair Oil"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative h-80 w-auto drop-shadow-2xl"
              />
            </div>
            <div className="space-y-5">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-gold mb-2">Best Seller</div>
                <h3 className="text-3xl font-display font-semibold">Premium Herbal Hair Oil</h3>
                <p className="text-muted-foreground mt-2">Hair fall & hair growth formula — 100ml premium glass bottle.</p>
              </div>

              <div className="flex items-end gap-3">
                <div className="text-2xl text-muted-foreground line-through">2000 PKR</div>
                <div className="text-5xl font-display font-bold gradient-text-gold">1500 PKR</div>
              </div>

              <ul className="space-y-2.5 text-sm">
                {[
                  "Free Home Delivery All Over Pakistan",
                  "Cash on Delivery Available",
                  "100% Natural & Organic",
                  "30-Day Visible Results",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full gradient-gold flex items-center justify-center text-xs">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="px-4 py-2.5 rounded-xl bg-destructive/10 text-destructive text-sm font-medium flex items-center gap-2">
                <span>⚠</span> Limited stock — only a few bottles left this week
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center gradient-gold text-foreground py-4 rounded-full font-semibold shadow-luxury hover:shadow-glow hover:scale-[1.02] transition-all"
              >
                Order on WhatsApp →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
