import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, Rocket, Cpu, Code2, Users, Globe, Zap, Megaphone } from "lucide-react";

function AnimatedItem({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

const advantages = [
  { icon: Rocket, text: "Full Praktik dan Project-Based" },
  { icon: Zap, text: "Langsung Menghasilkan 3 Karya Digital" },
  { icon: Cpu, text: "Menggunakan Teknologi AI dan Vibe Coding" },
  { icon: Code2, text: "Dapat Diikuti Semua Guru Tanpa Kemampuan Coding" },
  { icon: Users, text: "Materi Relevan dengan Kebutuhan Guru Era Digital" },
  { icon: Globe, text: "Website Siap Digunakan Setelah Workshop" },
  { icon: Megaphone, text: "Dapat Menjadi Sarana Promosi Kompetensi Guru" },
];

export default function Advantages() {
  return (
    <section id="keunggulan" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            KEUNGGULAN <span className="gradient-text">PROGRAM</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Program yang dirancang khusus untuk memastikan setiap peserta mendapatkan hasil maksimal
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {advantages.map((adv, i) => (
            <AnimatedItem key={i} delay={i * 0.08}>
              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                className="glass-card rounded-xl p-5 flex items-center gap-4 hover:border-accent/20 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <adv.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-slate-200 font-medium">{adv.text}</span>
                <CheckCircle2 className="w-5 h-5 text-teal-400 ml-auto flex-shrink-0" />
              </motion.div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
}
