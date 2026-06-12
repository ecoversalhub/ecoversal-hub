import { motion } from "framer-motion";

const reviews = [
  { name: "Ahmed Khan", city: "Lahore", text: "I noticed less hair fall within 2 weeks. After 2 months my bald patches started filling in. Best oil I've used.", r: 5 },
  { name: "Bilal Hussain", city: "Karachi", text: "Genuine product. My barber actually asked what I'm using. The herbal smell is calming, not overpowering.", r: 5 },
  { name: "Usman Tariq", city: "Islamabad", text: "Tried everything for years. Ecoversal Hub gave real results. Free delivery and COD made it easy to try.", r: 5 },
  { name: "Hamza Sheikh", city: "Faisalabad", text: "Hair feels thicker and roots feel stronger. Worth every rupee. Already ordered my second bottle.", r: 5 },
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-6 gradient-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Loved Across Pakistan</div>
          <h2 className="text-4xl md:text-6xl font-light">
            Real Stories,<br /><span className="italic gradient-text-gold font-medium">Real Results</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, i) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-3xl p-7 shadow-soft hover:shadow-luxury transition-all"
            >
              <div className="text-gold text-lg mb-3">{"★".repeat(rev.r)}</div>
              <p className="text-sm leading-relaxed text-foreground/80 mb-5">"{rev.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-foreground font-semibold">
                  {rev.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{rev.name}</div>
                  <div className="text-xs text-muted-foreground">{rev.city}, Pakistan</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
