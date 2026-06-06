import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Mic, UserCircle, Code, Sparkles } from "lucide-react";

function AnimatedItem({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

const sessions = [
  {
    number: "01",
    duration: "60 Menit",
    title: "PUBLIC SPEAKING FOR TEACHER",
    icon: Mic,
    color: "bg-amber-500/20 text-amber-400",
    items: ["Ice Breaking", "Public Speaking Framework", "Speaking Practice", "Video Speaking Simulation"],
  },
  {
    number: "02",
    duration: "45 Menit",
    title: "DIGITAL PERSONAL BRANDING",
    icon: UserCircle,
    color: "bg-teal-500/20 text-teal-400",
    items: ["Personal Branding Canvas", "Positioning Guru Profesional", "Penyusunan Profil Digital"],
  },
  {
    number: "03",
    duration: "75 Menit",
    title: "PRACTICE BY DESIGN",
    icon: Code,
    color: "bg-violet-500/20 text-violet-400",
    items: ["Pembuatan Video Personal Branding", "Vibe Coding Website", "Publishing Website", "Presentasi Hasil"],
  },
];

export default function Rundown() {
  return (
    <section id="rundown" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Clock className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-medium">Total 3 Jam Intensif</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            RUNDOWN <span className="gradient-text">WORKSHOP</span>
          </h2>
          <p className="text-slate-400">Alur pembelajaran yang terstruktur dan efektif</p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/50 via-teal-500/50 to-violet-500/50" />

          <div className="space-y-8">
            {sessions.map((session, i) => (
              <AnimatedItem key={i} delay={i * 0.15}>
                <div className="relative flex gap-6 sm:gap-8">
                  {/* Timeline dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${session.color} flex items-center justify-center border-2 border-primary`}>
                      <session.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="glass-card rounded-xl p-5 sm:p-6 flex-1 hover:border-accent/20 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
                      <span className="text-xs font-bold text-accent uppercase tracking-wider">
                        Sesi {session.number}
                      </span>
                      <span className="hidden sm:block text-slate-600">|</span>
                      <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {session.duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">{session.title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {session.items.map((item, j) => (
                        <div key={j} className="flex items-center gap-2 text-slate-300 text-sm">
                          <Sparkles className="w-3 h-3 text-accent/60" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
