import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, GraduationCap, Building2 } from "lucide-react";

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}

const achievements = [
  { icon: Users, number: "4.000+", label: "Guru Dilatih" },
  { icon: GraduationCap, number: "13.000+", label: "Siswa Dibina" },
  { icon: Building2, number: "300+", label: "Sekolah & Lembaga" },
  { icon: Award, number: "Expert", label: "Public Speaking & Education Inspirator" },
];

const expertise = [
  "Public Speaking",
  "Personal Branding",
  "Digital Creativity",
  "Pengembangan SDM Pendidikan",
];

export default function Speaker() {
  return (
    <section id="narasumber" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              NARA<span className="gradient-text">SUMBER</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Photo */}
          <AnimatedSection delay={0.1}>
            <div className="relative flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-teal/20 rounded-3xl blur-2xl transform scale-90" />
              <div className="relative">
                <div className="w-64 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-accent/20 shadow-2xl shadow-accent/10">
                  <img
                    src="https://www.image2url.com/r2/default/images/1780711934712-2c46b1ba-5a08-476c-8a82-fa7d28ef439b.png"
                    alt="Setya Ardhianta"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 border-2 border-accent/30 rounded-xl" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-teal/30 rounded-xl" />
              </div>
            </div>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection delay={0.2}>
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">Setya Ardhianta, MM.</h3>
              <p className="text-accent text-lg font-semibold mb-6">CEO & Inspiring Coach</p>
              <p className="text-slate-300 leading-relaxed mb-8">
                Praktisi pendidikan, trainer, dan pengembang program penguatan kompetensi guru dan siswa 
                yang telah berpengalaman dalam bidang Public Speaking, Personal Branding, Digital Creativity, 
                dan Pengembangan SDM Pendidikan.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {achievements.map((ach, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-card rounded-xl p-4 text-center hover:border-accent/20 transition-all duration-300"
                  >
                    <ach.icon className="w-5 h-5 text-accent mx-auto mb-2" />
                    <div className="text-xl font-bold text-white">{ach.number}</div>
                    <div className="text-xs text-slate-400">{ach.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Expertise */}
              <div>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Bidang Keahlian</h4>
                <div className="flex flex-wrap gap-2">
                  {expertise.map((exp, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-sm font-medium border border-accent/20"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
