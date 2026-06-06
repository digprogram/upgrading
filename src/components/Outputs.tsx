import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Video, Globe, FileText, Layout, Smartphone } from "lucide-react";

function AnimatedCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

const outputs = [
  { icon: Video, title: "Video Personal Branding Guru", desc: "Video profil profesional yang siap dipublikasikan", color: "from-amber-500/20 to-orange-500/20", iconColor: "text-amber-400" },
  { icon: Globe, title: "Website Personal Branding", desc: "Website profesional dengan profil, kompetensi, dan portofolio", color: "from-teal-500/20 to-cyan-500/20", iconColor: "text-teal-400" },
  { icon: Layout, title: "Website Open Class / Lecture", desc: "Landing page layanan workshop, seminar, dan training", color: "from-violet-500/20 to-purple-500/20", iconColor: "text-violet-400" },
  { icon: FileText, title: "Profil Profesional Digital", desc: "Profil yang siap digunakan di berbagai platform", color: "from-emerald-500/20 to-green-500/20", iconColor: "text-emerald-400" },
  { icon: Smartphone, title: "Personal Branding Canvas", desc: "Dokumen strategi branding yang terstruktur", color: "from-rose-500/20 to-pink-500/20", iconColor: "text-rose-400" },
  { icon: Globe, title: "Materi Promosi", desc: "Konten promosi yang siap digunakan untuk berbagai keperluan", color: "from-blue-500/20 to-indigo-500/20", iconColor: "text-blue-400" },
];

export default function Outputs() {
  return (
    <section id="output" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            OUTPUT <span className="gradient-text">PESERTA</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Setiap peserta akan menghasilkan karya digital nyata yang siap digunakan
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {outputs.map((out, i) => (
            <AnimatedCard key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card rounded-xl p-6 h-full hover:border-accent/30 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${out.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <out.icon className={`w-7 h-7 ${out.iconColor}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{out.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{out.desc}</p>
              </motion.div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
