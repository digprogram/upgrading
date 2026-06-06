import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, MapPin, ArrowRight } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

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

export default function Contact() {
  return (
    <section id="kontak" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              HUBUNGI <span className="gradient-text">KAMI</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Tertarik mengikuti workshop ini? Hubungi kami untuk informasi lebih lanjut dan pendaftaran.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <AnimatedSection delay={0.1}>
            <div className="glass-card rounded-2xl p-8 h-full">
              <h3 className="text-xl font-bold text-white mb-6">Contact Sinergi</h3>
              <div className="space-y-6">
                <a
                  href="https://wa.me/628123592716?text=Saya%20ingin%20info%20workshop%20Upgrading%20Teachers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20 hover:border-green-500/40 hover:bg-green-500/15 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-400">WhatsApp</p>
                    <p className="text-white font-semibold group-hover:text-green-400 transition-colors">Admin</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
                </a>

                <a
                  href="https://www.instagram.com/setyavaleno/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-pink-500/10 border border-pink-500/20 hover:border-pink-500/40 hover:bg-pink-500/15 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
                    <InstagramIcon className="w-6 h-6 text-pink-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-400">Instagram</p>
                    <p className="text-white font-semibold group-hover:text-pink-400 transition-colors">@setyavaleno</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/50 border border-slate-700/50">
                  <div className="w-12 h-12 rounded-xl bg-violet/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Lokasi</p>
                    <p className="text-white font-semibold">Indonesia</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* CTA Card */}
          <AnimatedSection delay={0.2}>
            <div className="glass-card rounded-2xl p-8 h-full flex flex-col justify-center border-accent/20">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Siap Menjadi Guru Berdampak?
                </h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Jangan lewatkan kesempatan untuk meningkatkan kompetensi, membangun branding profesional, 
                  dan memperluas peluang karier Anda di era digital.
                </p>
                <a
                  href="https://wa.me/628123592716?text=Saya%20ingin%20info%20workshop%20Upgrading%20Teachers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-primary font-bold rounded-xl transition-all duration-300 hover:scale-105 animate-pulse-glow"
                >
                  <MessageCircle className="w-5 h-5" />
                  Daftar via WhatsApp
                </a>
                <p className="mt-4 text-sm text-slate-500">
                  Kuota terbatas. Daftar sekarang!
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
