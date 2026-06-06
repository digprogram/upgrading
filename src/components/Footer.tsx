import { Mic, Globe, TrendingUp, Heart } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { label: "Beranda", href: "#beranda" },
    { label: "Mengapa", href: "#mengapa" },
    { label: "Materi", href: "#materi" },
    { label: "Rundown", href: "#rundown" },
    { label: "Output", href: "#output" },
    { label: "Manfaat", href: "#manfaat" },
    { label: "Narasumber", href: "#narasumber" },
    { label: "Kontak", href: "#kontak" },
  ];

  return (
    <footer className="relative py-16 border-t border-slate-800/50">
      <div className="absolute inset-0 bg-gradient-to-b from-primary to-primary-light" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tagline */}
        <div className="text-center mb-12">
          <p className="text-accent text-sm sm:text-base font-bold uppercase tracking-widest mb-2 leading-tight">
            Upgrading Teacher<br />Soft Skill
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="text-white">Public Speaking & </span>
            <span className="gradient-text">Digital Personal Branding</span>
            <span className="text-white"> for Teacher</span>
          </h3>
          <p className="text-teal-400 text-lg font-semibold mb-4">
            Empowering Teachers, Inspiring Students
          </p>
          <p className="text-slate-400 text-lg">
            Berani Bicara <span className="text-accent">•</span> Bangun Reputasi <span className="text-accent">•</span> Perluas Peluang
          </p>
        </div>

        <div className="section-divider max-w-2xl mx-auto mb-12" />

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-12">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="text-slate-400 hover:text-accent transition-colors text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Icons */}
        <div className="flex justify-center gap-6 mb-12">
          {[Mic, Globe, TrendingUp].map((Icon, i) => (
            <div key={i} className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-accent" />
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-slate-500 text-sm flex items-center justify-center gap-1">
            Dibuat dengan <Heart className="w-3 h-3 text-red-400 fill-red-400" /> oleh Contact Sinergi
          </p>
          <p className="text-slate-600 text-xs mt-2">
            © {new Date().getFullYear()} Public Speaking & Digital Personal Branding for Teacher. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
