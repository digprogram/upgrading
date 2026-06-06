import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

export default function VideoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // Extract YouTube video ID from the URL
  const videoId = "kj3WOybur6c";

  return (
    <section id="video" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(245,158,11,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.3) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Play className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-medium">Tonton Video</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            VIDEO <span className="gradient-text">WORKSHOP</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Lihat cuplikan keseruan dan testimoni dari workshop Public Speaking & Digital Personal Branding
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative glass-card rounded-2xl overflow-hidden p-3 sm:p-4 border-accent/20">
            <div className="flex flex-col items-center">
              <div className="relative w-full max-w-2xl aspect-video rounded-xl overflow-hidden bg-black shadow-2xl shadow-accent/20">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&rel=0&modestbranding=1&controls=1`}
                  title="Public Speaking & Digital Personal Branding for Teacher - Workshop"
                  frameBorder="0"
                  allow="accelerometer; autoplay; autoplay-policy; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>

            {/* Video Info Bar */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 px-2 pb-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Play className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm sm:text-base">Workshop Public Speaking & Personal Branding</h3>
                  <p className="text-slate-400 text-xs sm:text-sm">Untuk Guru dan Tenaga Pendidik</p>
                </div>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Tonton di YouTube
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
