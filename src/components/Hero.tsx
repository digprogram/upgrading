import { motion } from "framer-motion";
import { Mic, Globe, TrendingUp, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="beranda" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-primary" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(245,158,11,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-sm font-medium tracking-wide">Workshop Praktik Intensif 3 Jam</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-accent text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-widest mb-4 leading-tight"
        >
          Upgrading Teacher
          <br />
          Soft Skill
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold italic leading-tight mb-4"
        >
          <span className="text-white italic">PUBLIC SPEAKING</span>
          <br />
          <span className="text-white italic">& </span>
          <span className="gradient-text italic">DIGITAL PERSONAL</span>
          <br />
          <span className="gradient-text italic">BRANDING</span>
          <br />
          <span className="text-white text-3xl sm:text-4xl md:text-5xl italic">FOR TEACHER</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-teal-400 max-w-3xl mx-auto mb-4 font-semibold tracking-wide"
        >
          Empowering Teachers, Inspiring Students
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-md sm:text-lg text-slate-300 max-w-3xl mx-auto mb-4 italic"
        >
          "Speak with Impact, Build Your Reputation, Expand Your Opportunities"
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Program pengembangan kompetensi guru dan tenaga pendidik untuk membangun citra profesional,
          meningkatkan kemampuan komunikasi, serta memanfaatkan teknologi digital di era pendidikan modern.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <a
            href="#kontak"
            className="px-8 py-4 bg-accent hover:bg-accent-dark text-primary font-bold rounded-xl transition-all duration-300 hover:scale-105 animate-pulse-glow"
          >
            Daftar Sekarang
          </a>
          <a
            href="#showcase"
            className="px-8 py-4 border border-slate-600 hover:border-accent text-slate-300 hover:text-accent font-semibold rounded-xl transition-all duration-300 hover:scale-105"
          >
            Lihat Dokumentasi
          </a>
        </motion.div>

        {/* 3 Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { icon: Mic, label: "Public Speaking", desc: "Bicara Percaya Diri" },
            { icon: Globe, label: "Personal Branding", desc: "Citra Profesional" },
            { icon: TrendingUp, label: "Web Vibecoding", desc: "Perluas Peluang" },
          ].map((item, i) => (
            <div key={i} className="glass-card rounded-xl p-5 text-center hover:border-accent/30 transition-all duration-300">
              <item.icon className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-white">{item.label}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#mengapa" className="text-slate-500 hover:text-accent transition-colors">
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
