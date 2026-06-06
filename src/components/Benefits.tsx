import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, TrendingUp, Shield, MessageCircle, Network, Award, BookOpen, Users, Star, Eye, FolderOpen, Heart } from "lucide-react";

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

const benefitCategories = [
  {
    title: "Kompetensi",
    icon: Brain,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    items: [
      { icon: MessageCircle, text: "Meningkatkan kemampuan komunikasi profesional" },
      { icon: Users, text: "Meningkatkan kepercayaan diri berbicara di depan publik" },
      { icon: Star, text: "Menguasai personal branding digital" },
      { icon: Brain, text: "Memahami pemanfaatan AI dalam pengembangan profesi" },
      { icon: BookOpen, text: "Meningkatkan literasi digital" },
    ],
  },
  {
    title: "Karier",
    icon: TrendingUp,
    color: "text-teal-400",
    bgColor: "bg-teal-500/10",
    items: [
      { icon: Award, text: "Meningkatkan reputasi profesional" },
      { icon: Mic, text: "Membuka peluang menjadi narasumber" },
      { icon: Users, text: "Membuka peluang menjadi trainer atau coach" },
      { icon: Network, text: "Memperluas jejaring profesional" },
      { icon: TrendingUp, text: "Meningkatkan daya saing di era digital" },
    ],
  },
  {
    title: "Branding Profesional",
    icon: Shield,
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    items: [
      { icon: Eye, text: "Memiliki identitas digital yang kuat" },
      { icon: Smartphone, text: "Memiliki media promosi pribadi" },
      { icon: FolderOpen, text: "Memiliki portofolio online yang mudah diakses" },
      { icon: Heart, text: "Lebih dikenal oleh sekolah dan komunitas pendidikan" },
      { icon: Shield, text: "Meningkatkan kredibilitas sebagai pendidik" },
    ],
  },
];

function Mic(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

function Smartphone(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

export default function Benefits() {
  return (
    <section id="manfaat" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              MANFAAT BAGI GURU DAN <span className="gradient-text">TENAGA PENDIDIK</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Workshop ini memberikan dampak nyata pada tiga aspek utama pengembangan profesional
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {benefitCategories.map((cat, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="glass-card rounded-2xl p-6 sm:p-8 h-full hover:border-accent/20 transition-all duration-300">
                <div className={`w-14 h-14 rounded-xl ${cat.bgColor} flex items-center justify-center mb-6`}>
                  <cat.icon className={`w-7 h-7 ${cat.color}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-6">{cat.title}</h3>
                <div className="space-y-4">
                  {cat.items.map((item, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: j * 0.08 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <div className={`w-8 h-8 rounded-lg ${cat.bgColor} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <item.icon className={`w-4 h-4 ${cat.color}`} />
                      </div>
                      <span className="text-slate-300 text-sm leading-relaxed">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
