import { useRef, useState } from "react";
import { motion } from "framer-motion";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <section id="results" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Real Results</div>
          <h2 className="text-4xl md:text-6xl font-light">
            See the <span className="italic gradient-text-gold font-medium">Transformation</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Drag the slider to compare. Real results from real customers using Ecoversal Hub Premium Herbal Hair Oil.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          ref={ref}
          className="relative aspect-[4/3] md:aspect-[16/10] max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-luxury cursor-ew-resize select-none gold-border"
          onMouseDown={(e) => { dragging.current = true; move(e.clientX); }}
          onMouseMove={(e) => dragging.current && move(e.clientX)}
          onMouseUp={() => (dragging.current = false)}
          onMouseLeave={() => (dragging.current = false)}
          onTouchStart={(e) => { dragging.current = true; move(e.touches[0].clientX); }}
          onTouchMove={(e) => dragging.current && move(e.touches[0].clientX)}
          onTouchEnd={() => (dragging.current = false)}
        >
          <img src={after} alt="After using hair oil" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img src={before} alt="Before using hair oil" className="absolute inset-0 w-full h-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} />
          </div>

          {/* Labels */}
          <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-foreground/80 text-background text-xs uppercase tracking-wider backdrop-blur">Before</div>
          <div className="absolute top-5 right-5 px-3 py-1.5 rounded-full gradient-gold text-foreground text-xs uppercase tracking-wider">After</div>

          {/* Slider line */}
          <div className="absolute top-0 bottom-0 w-1 gradient-gold pointer-events-none" style={{ left: `${pos}%`, transform: "translateX(-50%)" }} />
          <div
            className="absolute top-1/2 w-12 h-12 rounded-full bg-card shadow-luxury flex items-center justify-center pointer-events-none"
            style={{ left: `${pos}%`, transform: "translate(-50%, -50%)" }}
          >
            <svg className="w-6 h-6 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
          {[
            { n: "10K+", l: "Happy Customers" },
            { n: "4.9★", l: "Average Rating" },
            { n: "98%", l: "See Results" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-display gradient-text-gold font-semibold">{s.n}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
