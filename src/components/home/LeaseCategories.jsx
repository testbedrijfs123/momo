import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import SectionLabel from "@/components/common/SectionLabel";

const CATEGORIES = [
  {
    key: "personen",
    img: "https://kalajiautomotive.nl/personen.jpeg",
    titleKey: "cat_personen_title",
    descKey: "cat_personen_desc",
  },
  {
    key: "bedrijfs",
    img: "https://kalajiautomotive.nl/bedrijfs.jpeg",
    titleKey: "cat_bedrijfs_title",
    descKey: "cat_bedrijfs_desc",
  },
  {
    key: "vrachtwagens",
    img: "https://kalajiautomotive.nl/vracht.jpeg",
    titleKey: "cat_vrachtwagens_title",
    descKey: "cat_vrachtwagens_desc",
  },
];

export default function LeaseCategories() {
  const { t } = useTranslation();

  return (
    <section className="py-24 lg:py-32 border-t border-steel">
      <div className="w-full px-6 lg:px-12">
        <SectionLabel index="01">{t("lease_eyebrow")}</SectionLabel>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-alabaster">
            {t("lease_title")}
          </h2>
          <p className="text-alabaster/60 max-w-md leading-relaxed">
            {t("lease_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={`/inventory?category=${cat.key}`}
                className="group block relative aspect-[4/5] overflow-hidden border border-steel"
              >
                <img
                  src={cat.img}
                  alt={t(cat.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                <div className="absolute bottom-0 w-full p-6">
                  <h3 className="text-2xl font-bold text-alabaster">{t(cat.titleKey)}</h3>
                  <p className="mt-2 text-sm text-alabaster/70">{t(cat.descKey)}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-ochre">
                    {t("cat_view")}
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}