import React from "react";
import { motion } from "framer-motion";
import { Moon, Wallet, Eye, Car, Handshake } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import SectionLabel from "@/components/common/SectionLabel";

const ITEMS = [
  { icon: Moon, titleKey: "halal_sharia", descKey: "halal_sharia_desc" },
  { icon: Wallet, titleKey: "halal_interest", descKey: "halal_interest_desc" },
  { icon: Eye, titleKey: "halal_transparent", descKey: "halal_transparent_desc" },
  { icon: Car, titleKey: "halal_usage", descKey: "halal_usage_desc" },
  { icon: Handshake, titleKey: "halal_fair", descKey: "halal_fair_desc" },
];

export default function HalalLease() {
  const { t } = useTranslation();

  return (
    <section className="py-24 lg:py-40 border-t border-steel bg-card">
      <div className="w-full px-6 lg:px-12 max-w-5xl mx-auto">
        <SectionLabel index="03">{t("halal_eyebrow")}</SectionLabel>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-alabaster">
          {t("halal_title")}
        </h2>
        <p className="mt-8 text-lg text-alabaster/60 leading-relaxed max-w-3xl">
          {t("halal_subtitle")}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.titleKey}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-5 p-6 border border-steel bg-obsidian hover:border-ochre/40 transition-colors"
            >
              <div className="shrink-0 w-12 h-12 flex items-center justify-center border border-ochre/40">
                <item.icon className="w-5 h-5 text-ochre" />
              </div>
              <div>
                <h3 className="font-bold text-alabaster">{t(item.titleKey)}</h3>
                <p className="mt-1.5 text-sm text-alabaster/60 leading-relaxed">{t(item.descKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}