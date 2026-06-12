import { motion } from "framer-motion";
import bottle from "@/assets/bottle.png";

export function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Apply",
      d: "Take 5–7 drops of Ecoversal Hub oil onto your fingertips and part your hair to expose the scalp.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11z" />
        </svg>
      ),
    },
    {
      n: "02",
      t: "Massage",
      d: "Gently massage in circular motions for 5 minutes to boost blood flow and let the herbs absorb deep into the roots.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
        </svg>
      ),
    },
    {
      n: "03",
      t: "Rest Overnight",
      d: "Leave it overnight (or minimum 2 hours) so rosemary, fenugreek & aloe vera nourish dormant follicles.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ),
    },
    {
      n: "04",
      t: "Wash & Repeat",
      d: "Rinse with mild shampoo. Use 3× per week. See visible regrowth & reduced fall in 4–6 weeks.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="how" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 -left-32 w-[400px] h-[400px] rounded-full radial-glow opacity-50" />
      <div className="absolute bottom-0 -right-32 w-[400px] h-[400px] rounded-full radial-glow opacity-40" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">The Ritual</div>
          <h2 className="text-4xl md:text-6xl font-light">
            How It <span className="italic gradient-text-gold font-medium">Works</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A simple 4-step ritual rooted in ancient ayurveda — designed for visible results.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left — bottle showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative flex items-center justify-center h-[500px]"
          >
            {/* Glow rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute w-[340px] h-[340px] rounded-full border border-dashed border-gold/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
              className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-gold/15"
            />
            <div className="absolute w-[320px] h-[320px] rounded-full radial-glow blur-2xl" />

            {/* Oil droplets */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                style={{
                  left: `${30 + i * 12}%`,
                  top: `${15 + (i % 2) * 8}%`,
                }}
                animate={{ y: [0, 30, 0], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.5 }}
              >
                💧
              </motion.div>
            ))}

            <motion.img
              src={bottle}
              alt="Ecoversal Hub Premium Herbal Hair Oil"
              className="relative z-10 h-[460px] w-auto drop-shadow-[0_30px_50px_rgba(60,80,40,0.35)]"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating ingredient chips */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute top-12 left-0 glass rounded-2xl px-4 py-2.5 shadow-soft"
            >
              <div className="text-xs text-muted-foreground">Active</div>
              <div className="text-sm font-semibold text-herb">🌿 Rosemary + Aloe</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-16 right-0 glass rounded-2xl px-4 py-2.5 shadow-soft"
            >
              <div className="text-xs text-muted-foreground">Result</div>
              <div className="text-sm font-semibold text-gold">+ 47% Regrowth</div>
            </motion.div>
          </motion.div>

          {/* Right — steps timeline */}
          <div className="lg:col-span-7 relative">
            {/* Vertical line */}
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent hidden sm:block" />

            <div className="space-y-5">
              {steps.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  className="group relative flex gap-5 p-5 rounded-2xl glass shadow-soft hover:shadow-luxury hover:-translate-y-1 transition-all duration-500"
                >
                  {/* Icon circle */}
                  <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center shadow-luxury text-foreground group-hover:scale-110 transition-transform duration-500">
                      <div className="w-6 h-6">{s.icon}</div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-foreground text-background text-[10px] font-semibold flex items-center justify-center shadow-soft">
                      {s.n}
                    </div>
                  </div>

                  <div className="flex-1 pt-1">
                    <h3 className="text-xl md:text-2xl font-display font-semibold mb-1 group-hover:text-gold transition-colors">
                      {s.t}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{s.d}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex items-center gap-3 px-5 py-3 rounded-full bg-card border border-gold/30 shadow-soft w-fit"
            >
              <span className="text-gold text-lg">✦</span>
              <span className="text-sm font-medium">
                Visible results in <span className="gradient-text-gold font-semibold">4–6 weeks</span> · Backed by 10K+ users
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
