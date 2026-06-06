import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Star, User } from "lucide-react";

function AnimatedCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

const testimonials = [
  {
    name: "Siti Iswatun, S.Pd.",
    role: "Guru SD",
    message: "Workshop ini sangat bermanfaat sekali! Saya jadi lebih percaya diri berbicara di depan kelas dan kamera. Materinya sangat aplikatif dan langsung bisa dipraktikkan di sekolah.",
    rating: 5,
  },
  {
    name: "Budi Santoso, S.Pd.",
    role: "Guru SMP",
    message: "Saya mendapatkan insight baru tentang personal branding digital. Sekarang saya punya website pribadi dan video profil yang profesional. Pelatihan ini sangat relevan dengan kebutuhan guru era digital.",
    rating: 5,
  },
  {
    name: "Dewi Anggraeni, M.Pd.",
    role: "Guru SMA",
    message: "Luar biasa! Dari yang awalnya ragu dengan teknologi, sekarang mahir membuat website dan video sendiri. Konsep Vibe Coding-nya sangat membantu guru zaman now. Sangat direkomendasikan untuk semua guru!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-teal/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Quote className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-medium">Testimoni Peserta</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">TESTI</span>
            <span className="gradient-text">MONI</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Kesan dan pengalaman nyata dari guru SD, SMP, dan SMA setelah mengikuti workshop
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedCard key={index} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass-card rounded-2xl p-6 sm:p-8 h-full hover:border-accent/20 transition-all duration-300 border-2 border-transparent hover:border-accent/30 flex flex-col"
              >
                {/* Quote Icon & Rating */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Quote className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Message */}
                <p className="text-slate-300 leading-relaxed text-sm mb-6 flex-grow italic">
                  "{testimonial.message}"
                </p>

                {/* Divider */}
                <div className="border-t border-slate-700/50 pt-5 mt-auto">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center border-2 border-accent/30">
                      <User className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                      <p className="text-xs font-semibold text-teal-400">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedCard>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-slate-300 mb-6 text-lg">
            Ingin merasakan manfaat yang sama?
          </p>
          <a
            href="https://wa.me/628123592716?text=Saya%20ingin%20info%20workshop%20Upgrading%20Teachers"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-primary font-bold rounded-xl transition-all duration-300 hover:scale-105 animate-pulse-glow"
          >
            Daftar Sekarang Juga!
          </a>
        </motion.div>
      </div>
    </section>
  );
}
