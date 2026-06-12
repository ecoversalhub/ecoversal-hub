import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import bottle from "@/assets/bottle.png";
import { whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-15, 15]), { stiffness: 80, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section id="top" className="relative min-h-screen pt-28 pb-16 overflow-hidden gradient-cream">
      {/* Decorative orbs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full radial-glow opacity-70" />
      <div className="absolute top-40 -right-40 w-[600px] h-[600px] rounded-full radial-glow opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-xs uppercase tracking-[0.2em] text-herb"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-herb animate-pulse" />
            100% Natural Herbal Formula
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05]">
            Reduce <span className="italic gradient-text-gold font-medium">Hair Fall</span>,
            <br />Regrow New Hair
            <br /><span className="font-medium">Naturally</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
            A premium ayurvedic blend of rosemary, fenugreek, aloe vera & rare botanicals — crafted to restore strength, shine, and density.
          </p>

          <div className="flex items-end gap-4">
            <div className="text-3xl text-muted-foreground line-through">2000 PKR</div>
            <div className="text-5xl font-display font-semibold gradient-text-gold">1500 PKR</div>
            <div className="text-xs uppercase tracking-wider text-herb font-medium pb-2">Save 25%</div>
          </div>

          <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-card shadow-soft w-fit">
            <span className="text-gold">✦</span>
            <span className="text-sm font-medium">Free Home Delivery All Over Pakistan</span>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden gradient-gold text-foreground px-8 py-4 rounded-full font-medium shadow-luxury hover:shadow-glow transition-all hover:scale-105 flex items-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Order Now on WhatsApp
            </a>
            <a
              href="#results"
              className="px-8 py-4 rounded-full font-medium border border-foreground/20 hover:bg-foreground hover:text-background transition-all"
            >
              View Results
            </a>
          </div>
        </motion.div>

        {/* Right - 3D bottle */}
        <div ref={ref} onMouseMove={onMove} className="relative h-[480px] lg:h-[560px] flex items-center justify-center" style={{ perspective: 1200 }}>
          {/* Glow ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-gold/40"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute w-[400px] h-[400px] rounded-full border border-dashed border-gold/20"
          />
          <div className="absolute w-[320px] h-[320px] rounded-full radial-glow blur-2xl" />

          {/* Floating particles */}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-gold/60"
              style={{
                left: `${50 + Math.cos((i / 10) * Math.PI * 2) * 30}%`,
                top: `${50 + Math.sin((i / 10) * Math.PI * 2) * 30}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.4, 1, 0.4],
                scale: [1, 1.5, 1],
              }}
              transition={{ duration: 3 + i * 0.3, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}

          {/* Bottle */}
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            className="relative z-10"
          >
            <motion.img
              src={bottle}
              alt="Ecoversal Hub Premium Herbal Hair Oil"
              width={400}
              height={560}
              className="relative h-[420px] lg:h-[500px] w-auto drop-shadow-[0_40px_60px_rgba(60,80,40,0.35)]"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Reflection */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-6 bg-foreground/20 blur-2xl rounded-full" />
          </motion.div>

          {/* Floating chips */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute top-12 right-4 lg:right-0 glass rounded-2xl px-4 py-3 shadow-soft"
          >
            <div className="text-xs text-muted-foreground">Verified</div>
            <div className="text-sm font-semibold text-herb">100% Organic</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-24 left-4 lg:left-0 glass rounded-2xl px-4 py-3 shadow-soft"
          >
            <div className="text-xs text-muted-foreground">Customer Rating</div>
            <div className="text-sm font-semibold text-gold">★★★★★ 4.9/5</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
