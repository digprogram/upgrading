import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, XCircle, Target, Award, Users, Lightbulb, ArrowRight } from "lucide-react";

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function WhySection() {
  const roles = [
    "Inspirator bagi siswa dan masyarakat",
    "Narasumber dan praktisi pendidikan",
    "Creator konten edukatif",
    "Trainer dan fasilitator pembelajaran",
    "Representasi profesional sekolah di ruang digital",
  ];

  const challenges = [
    "Belum memiliki personal branding profesional",
    "Belum memiliki media digital untuk memperkenalkan kompetensinya",
    "Kesulitan memanfaatkan teknologi AI dan website untuk pengembangan karier",
  ];

  const objectives = [
    { icon: Target, text: "Berkomunikasi lebih percaya diri dan profesional" },
    { icon: Award, text: "Membangun citra diri sebagai guru inspiratif" },
    { icon: Users, text: "Membuat video personal branding yang menarik" },
    { icon: Globe, text: "Memiliki website personal branding profesional" },
    { icon: Lightbulb, text: "Memiliki website layanan Open Class, Training, Seminar, atau Lecture" },
    { icon: Zap, text: "Memanfaatkan AI dan Vibe Coding untuk membangun media promosi diri secara cepat" },
  ];

  return (
    <>
      {/* WHY IMPORTANT */}
      <section id="mengapa" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                MENGAPA WORKSHOP INI <span className="gradient-text">PENTING?</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Di era digital, guru tidak hanya berperan sebagai pendidik di dalam kelas, tetapi juga sebagai:
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <AnimatedSection delay={0.1}>
              <div className="glass-card rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold text-accent mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6" />
                  Peran Guru di Era Digital
                </h3>
                <div className="space-y-4">
                  {roles.map((role, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-accent mt-1">✅</span>
                      <span className="text-slate-300">{role}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="glass-card rounded-2xl p-8 h-full border-red-500/10">
                <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                  <XCircle className="w-6 h-6" />
                  Tantangan yang Dihadapi
                </h3>
                <div className="space-y-4">
                  {challenges.map((challenge, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-red-400 mt-1 text-sm">●</span>
                      <span className="text-slate-300">{challenge}</span>
                    </motion.div>
                  ))}
                </div>
                <p className="mt-6 text-slate-400 text-sm italic">
                  Melalui workshop ini, peserta akan belajar sekaligus langsung menghasilkan karya digital yang siap digunakan.
                </p>

                {/* Hubungi Kami CTA */}
                <div className="mt-6 pt-6 border-t border-slate-700/50">
                  <p className="text-slate-300 text-sm mb-4">
                    Ingin mengatasi tantangan ini? Segera hubungi kami:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://wa.me/628123592716?text=Saya%20ingin%20info%20workshop%20Upgrading%20Teachers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-5 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold text-sm rounded-lg transition-all duration-300 hover:scale-105"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      WhatsApp Sekarang
                    </a>
                    <a
                      href="#kontak"
                      className="flex items-center justify-center gap-2 px-5 py-3 bg-accent hover:bg-accent-dark text-primary font-semibold text-sm rounded-lg transition-all duration-300 hover:scale-105"
                    >
                      <ArrowRight className="w-4 h-4" />
                      Hubungi Kami
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* OBJECTIVES */}
      <section id="tujuan" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                TUJUAN <span className="gradient-text">WORKSHOP</span>
              </h2>
              <p className="text-slate-400">Setelah mengikuti workshop, peserta mampu:</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="glass-card rounded-xl p-6 hover:border-accent/30 transition-all duration-300 h-full"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <obj.icon className="w-6 h-6 text-accent" />
                  </div>
                  <p className="text-slate-300 leading-relaxed">{obj.text}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Zap(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function Globe(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
