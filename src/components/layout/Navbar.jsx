import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import { useTranslation, LANGUAGES } from "@/lib/i18n";

const LOGO_URL = "https://kalajiautomotive.nl/logor.jpeg";

export default function Navbar() {
  const { lang, setLang, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const desktopLangRef = useRef(null);
  const mobileLangRef = useRef(null);

  const NAV = [
    { label: t("nav_inventory"), to: "/inventory" },
    { label: t("nav_lease"), to: "/financing" },
    { label: t("nav_service"), to: "/service" },
    { label: t("nav_warranty"), to: "/warranty" },
    { label: t("nav_accessories"), to: "/accessories" },
    { label: t("nav_contact"), to: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onClick = (e) => {
      const isInsideDesktop = desktopLangRef.current?.contains(e.target);
      const isInsideMobile = mobileLangRef.current?.contains(e.target);
      if (!isInsideDesktop && !isInsideMobile) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-obsidian/90 backdrop-blur-md border-b border-steel" : "bg-transparent"
      }`}
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={LOGO_URL}
              alt="Kalaji Automotive Logo"
              className="w-11 h-11 rounded-full object-cover border-2 border-ochre shadow-lg"
            />
            <span className="font-heading font-extrabold tracking-tight text-lg text-alabaster">
              KALAJI<span className="text-ochre">/</span>AUTOMOTIVE
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  location.pathname === item.to
                    ? "text-ochre"
                    : "text-alabaster/70 hover:text-alabaster"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/book"
              className="px-5 py-2.5 bg-ochre text-obsidian text-sm font-semibold hover:bg-ochre/90 transition-colors"
            >
              {t("nav_book")}
            </Link>

            {/* Language switcher */}
            <div className="relative" ref={desktopLangRef}>
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-sm text-alabaster/70 hover:text-ochre transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{LANGUAGES[lang].flag}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-popover border border-steel shadow-xl">
                  {Object.values(LANGUAGES).map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className={`flex items-center gap-2 w-full px-4 py-2.5 text-sm text-left hover:bg-card transition-colors ${
                        lang === l.code ? "text-ochre" : "text-alabaster/70"
                      }`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="relative" ref={mobileLangRef}>
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 text-sm text-alabaster/70 hover:text-ochre w-10 h-10 justify-center"
              >
                <Globe className="w-4 h-4" />
                <span className="text-base">{LANGUAGES[lang].flag}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-popover border border-steel shadow-xl z-50">
                  {Object.values(LANGUAGES).map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className={`flex items-center gap-2 w-full px-4 py-2.5 text-sm text-left hover:bg-card transition-colors ${
                        lang === l.code ? "text-ochre" : "text-alabaster/70"
                      }`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              className="text-alabaster w-11 h-11 flex items-center justify-center"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-obsidian border-t border-steel px-6 py-6 flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="py-3 text-base font-medium text-alabaster/80 hover:text-ochre border-b border-steel/50"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/book"
            className="mt-4 px-5 py-3.5 bg-ochre text-obsidian text-center font-semibold"
          >
            {t("nav_book")}
          </Link>
        </div>
      )}
    </header>
  );
}