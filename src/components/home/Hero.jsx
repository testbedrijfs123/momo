import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Music2, Instagram } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const HERO_BG = "https://kalajiautomotive.nl/bg.jpeg";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-obsidian">
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Kalaji Automotive premium showroom"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 to-transparent" />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 pb-20 lg:pb-28 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-ochre" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-ochre">
              {t("hero_eyebrow")}
            </span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-alabaster leading-[0.95]">
            {t("hero_title_1")}<br />
            <span className="text-ochre">{t("hero_title_2")}</span>
          </h1>
          <p className="mt-8 text-lg text-alabaster/70 max-w-xl leading-relaxed">
            {t("hero_subtitle")}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              to="/inventory"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-ochre text-obsidian font-semibold hover:bg-ochre/90 transition-colors"
            >
              {t("hero_button_primary")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-steel text-alabaster font-semibold hover:border-ochre transition-colors"
            >
              {t("hero_button_secondary")}
            </Link>
          </div>

          {/* Contact icons */}
          <div className="mt-12">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-alabaster/50 mb-4">
              {t("hero_contact_title")}
            </p>
            <div className="flex gap-3">
              <a href="https://www.tiktok.com/@kalajiautobedrijf" target="_blank" rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center border border-steel text-alabaster/60 hover:text-ochre hover:border-ochre transition-colors">
                <Music2 className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/kalaji_automotive" target="_blank" rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center border border-steel text-alabaster/60 hover:text-ochre hover:border-ochre transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://wa.me/31638624600" target="_blank" rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center border border-steel text-alabaster/60 hover:text-ochre hover:border-ochre transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}