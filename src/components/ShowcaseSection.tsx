import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ShowcaseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="showcase" className="py-12 sm:py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />

      {/* Decorative blurred circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-teal/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Title */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
              <span className="text-white">Workshop </span>
              <span className="gradient-text">Interaktif</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
              Pengalaman belajar langsung, praktis, dan menghasilkan karya nyata untuk guru dan tenaga pendidik
            </p>
          </div>

          {/* Main Image Showcase */}
          <div className="relative max-w-md sm:max-w-lg mx-auto">
            {/* Glow effect behind image */}
            <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-br from-accent/25 via-amber-500/10 to-teal-500/20 rounded-3xl blur-2xl" />

            {/* Decorative frames */}
            <div className="absolute -top-4 -right-4 w-20 h-20 sm:w-24 sm:h-24 border-2 border-accent/30 rounded-2xl" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 sm:w-20 sm:h-20 border-2 border-teal-500/30 rounded-2xl" />

            {/* Phone/Mobile-style frame */}
            <div className="relative glass-card rounded-3xl overflow-hidden p-2 sm:p-3 border-accent/20 shadow-2xl shadow-accent/10">
              {/* Status bar mock */}
              <div className="flex justify-between items-center px-3 py-1 text-xs text-slate-500 mb-1">
                <span className="font-semibold">Workshop</span>
                <span className="text-accent">●</span>
              </div>

              {/* Image */}
              <div className="relative w-full rounded-2xl overflow-hidden aspect-[3/4] bg-primary-light">
                <img
                  src="https://www.image2url.com/r2/default/images/1780754251512-ec99efd8-6ce7-4ca6-918a-dbfbf09e0bcc.png"
                  alt="Workshop Public Speaking & Digital Personal Branding untuk Guru"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent pointer-events-none" />

                {/* Play button overlay */}
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 rounded-full bg-accent/90 flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="py-4 px-3 text-center mt-1">
                <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">
                  Workshop Eksklusif
                </p>
                <p className="text-white text-sm sm:text-base font-semibold">
                  Untuk Guru & Tenaga Pendidik
                </p>

                {/* CTA Row */}
                <div className="flex items-center justify-center gap-3 mt-4">
                  <a
                    href="https://wa.me/628123592716?text=Saya%20ingin%20info%20workshop%20Upgrading%20Teachers"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
                    </svg>
                    Daftar
                  </a>
                  <a
                    href="#materi"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-dark text-primary text-sm font-semibold rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    Lihat Materi
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
