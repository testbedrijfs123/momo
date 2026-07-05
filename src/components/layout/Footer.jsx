import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin, MessageCircle, Music2 } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const LOGO_URL = "https://kalajiautomotive.nl/logor.jpeg";

export default function Footer() {
  const { t } = useTranslation();

  const COLS = [
    {
      title: t("footer_explore"),
      links: [
        { label: t("nav_inventory"), to: "/inventory" },
        { label: t("nav_lease"), to: "/financing" },
        { label: t("nav_book"), to: "/book" },
      ],
    },
    {
      title: t("footer_ownership"),
      links: [
        { label: t("nav_service"), to: "/service" },
        { label: t("nav_warranty"), to: "/warranty" },
        { label: t("nav_accessories"), to: "/accessories" },
      ],
    },
    {
      title: t("footer_company"),
      links: [
        { label: t("nav_contact"), to: "/contact" },
        { label: t("nav_inventory"), to: "/inventory" },
      ],
    },
  ];

  return (
    <footer className="bg-obsidian border-t border-steel">
      <div className="w-full px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img
                src={LOGO_URL}
                alt="Kalaji Automotive Logo"
                className="w-12 h-12 rounded-full object-cover border-2 border-ochre"
              />
              <span className="font-heading font-extrabold tracking-tight text-lg text-alabaster">
                KALAJI<span className="text-ochre">/</span>AUTOMOTIVE
              </span>
            </Link>
            <p className="text-alabaster/50 text-sm max-w-xs leading-relaxed">
              {t("brand_tagline")}. {t("halal_subtitle")}
            </p>
            <div className="flex gap-3 mt-6">
              <a href="https://www.instagram.com/kalaji_automotive" target="_blank" rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center border border-steel text-alabaster/60 hover:text-ochre hover:border-ochre transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.tiktok.com/@kalajiautobedrijf" target="_blank" rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center border border-steel text-alabaster/60 hover:text-ochre hover:border-ochre transition-colors">
                <Music2 className="w-4 h-4" />
              </a>
              <a href="https://wa.me/31638624600" target="_blank" rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center border border-steel text-alabaster/60 hover:text-ochre hover:border-ochre transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="mailto:info@kalajiautomotive.nl"
                className="w-11 h-11 flex items-center justify-center border border-steel text-alabaster/60 hover:text-ochre hover:border-ochre transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-ochre mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-alabaster/60 hover:text-alabaster transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact details */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-steel">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-ochre shrink-0 mt-1" />
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-alabaster/50">{t("contact_address")}</p>
              <p className="text-sm text-alabaster/80 mt-1">{t("contact_address_value")}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-ochre shrink-0 mt-1" />
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-alabaster/50">{t("contact_phone")}</p>
              <a href="tel:+31638624600" className="text-sm text-alabaster/80 hover:text-ochre mt-1 block">+31 6 38624600</a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-ochre shrink-0 mt-1" />
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-alabaster/50">{t("contact_email")}</p>
              <a href="mailto:info@kalajiautomotive.nl" className="text-sm text-alabaster/80 hover:text-ochre mt-1 block">info@kalajiautomotive.nl</a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-steel flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono-tech text-xs text-alabaster/40">
            © {new Date().getFullYear()} KALAJI AUTOMOTIVE — {t("footer_rights")}
          </p>
          <div className="flex gap-6 font-mono-tech text-xs text-alabaster/40">
            <a href="/privacy" className="hover:text-ochre">{t("footer_privacy")}</a>
            <a href="/voorwaarden" className="hover:text-ochre">{t("footer_terms")}</a>
            <span>{t("footer_powered")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}