import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mic, UserCircle, Code, Video, Palette, Monitor, BookOpen, Layers } from "lucide-react";

function AnimatedCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

const materials = [
  {
    number: "01",
    icon: Mic,
    title: "PUBLIC SPEAKING FOR TEACHER",
    discussion: [
      "Teknik berbicara percaya diri",
      "Cara menyampaikan materi yang menarik",
      "Membangun personal presence sebagai guru",
      "Teknik komunikasi inspiratif",
      "Public speaking di depan kamera",
      "Storytelling untuk pendidikan",
    ],
    practice: [
      "Latihan perkenalan profesional",
      "Simulasi presentasi singkat",
      "Recording video speaking",
    ],
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/20",
  },
  {
    number: "02",
    icon: UserCircle,
    title: "HOW TO CREATE DIGITAL PERSONAL BRANDING",
    discussion: [
      "Mengenali keunikan dan kekuatan diri",
      "Menentukan positioning sebagai guru profesional",
      "Membangun citra positif di era digital",
      "Strategi meningkatkan kredibilitas",
      "Membuat profil profesional yang menarik",
      "Optimalisasi media sosial dan platform digital",
    ],
    practice: [
      "Menyusun Personal Branding Canvas",
      "Menulis Profil Profesional",
      "Menentukan niche dan expertise",
    ],
    color: "from-teal-500/20 to-cyan-500/20",
    borderColor: "border-teal-500/20",
  },
  {
    number: "03",
    icon: Code,
    title: "PRACTICE BY DESIGN",
    discussion: [
      "Pemanfaatan AI untuk produktivitas guru",
      "Pembuatan website tanpa coding rumit",
      "Konsep Vibe Coding untuk pendidik",
      "Mendesain website profesional dalam waktu singkat",
    ],
    projects: [
      {
        icon: Video,
        title: "VIDEO PERSONAL BRANDING",
        items: ["Script perkenalan profesional", "Video profil guru", "Video promosi kompetensi diri"],
      },
      {
        icon: Monitor,
        title: "PERSONAL BRANDING WEBSITE",
        items: ["Profil Guru", "Kompetensi", "Portofolio", "Prestasi", "Kontak"],
      },
      {
        icon: Layers,
        title: "OPEN CLASS / LECTURE WEBSITE",
        items: ["Workshop", "Seminar", "Training", "Coaching", "Narasumber Pendidikan"],
      },
    ],
    color: "from-violet-500/20 to-purple-500/20",
    borderColor: "border-violet-500/20",
  },
];

export default function Materials() {
  return (
    <section id="materi" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedCard>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              MATERI <span className="gradient-text">WORKSHOP</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Tiga pilar utama yang akan membekali peserta dengan keterampilan komunikasi, branding, dan teknologi digital.
            </p>
          </div>
        </AnimatedCard>

        <div className="space-y-8">
          {materials.map((mat, i) => (
            <AnimatedCard key={i} delay={i * 0.15}>
              <div className={`glass-card rounded-2xl p-6 sm:p-8 border ${mat.borderColor} hover:border-opacity-50 transition-all duration-300`}>
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Header */}
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl font-black text-accent/30">{mat.number}</span>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mat.color} flex items-center justify-center`}>
                        <mat.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{mat.title}</h3>
                  </div>

                  {/* Content */}
                  <div className="lg:w-2/3">
                    {mat.projects ? (
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Pembahasan
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {mat.discussion.map((item, j) => (
                              <div key={j} className="flex items-start gap-2 text-slate-300 text-sm">
                                <span className="text-accent mt-1">▸</span>
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-teal-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Palette className="w-4 h-4" />
                            Praktik Langsung
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {mat.projects.map((proj, j) => (
                              <div key={j} className="bg-primary/50 rounded-xl p-4 border border-slate-700/50">
                                <div className="flex items-center gap-2 mb-3">
                                  <proj.icon className="w-4 h-4 text-accent" />
                                  <span className="text-xs font-bold text-white uppercase">{proj.title}</span>
                                </div>
                                <div className="space-y-1">
                                  {proj.items.map((item, k) => (
                                    <div key={k} className="text-slate-400 text-xs flex items-center gap-1">
                                      <span className="w-1 h-1 rounded-full bg-teal-400" />
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Pembahasan
                          </h4>
                          <div className="space-y-2">
                            {mat.discussion.map((item, j) => (
                              <div key={j} className="flex items-start gap-2 text-slate-300 text-sm">
                                <span className="text-accent mt-1">▸</span>
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-teal-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Palette className="w-4 h-4" />
                            Praktik
                          </h4>
                          <div className="space-y-2">
                            {mat.practice!.map((item, j) => (
                              <div key={j} className="flex items-start gap-2 text-slate-300 text-sm">
                                <span className="text-teal-400 mt-1">▸</span>
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
