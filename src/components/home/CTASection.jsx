import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

export default function CTASection() {
  const { t } = useTranslation();
  return (
    <section className="py-24 lg:py-32 border-t border-steel bg-obsidian">
      <div className="w-full px-6 lg:px-12 text-center">
        <h2 className="text-4xl lg:text-6xl font-extrabold text-alabaster max-w-3xl mx-auto">
          {t("cta_title")}
        </h2>
        <p className="mt-6 text-lg text-alabaster/60 max-w-xl mx-auto">
          {t("cta_subtitle")}
        </p>
        <Link
          to="/book"
          className="mt-10 inline-flex items-center gap-2 px-8 py-4 bg-ochre text-obsidian font-semibold hover:bg-ochre/90 transition-colors"
        >
          {t("cta_button")}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}