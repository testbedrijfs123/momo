import React, { useState } from "react";
import { Link } from "react-router-dom";
import { monthlyPayment } from "@/lib/loan";
import { fmtPrice } from "@/lib/format";
import { useTranslation } from "@/lib/i18n";

export default function LiveQuote({ price }) {
  const { t } = useTranslation();
  const [down, setDown] = useState(Math.round(price * 0.1));
  const [term, setTerm] = useState(60);
  const [rate, setRate] = useState(0);

  const payment = monthlyPayment(price, down, rate, term);

  return (
    <div className="bg-card border border-steel p-6">
      <p className="font-mono-tech text-xs uppercase tracking-widest text-ochre mb-1">
        {t("quote_title")}
      </p>
      <div className="flex items-baseline gap-2 mb-6">
        <span className="font-mono-tech text-4xl font-semibold text-alabaster">
          {fmtPrice(Math.round(payment))}
        </span>
        <span className="text-alabaster/50 text-sm">{t("quote_per_month")}</span>
      </div>

      <Field label={t("quote_down")} value={fmtPrice(down)}>
        <input type="range" min={0} max={price} step={500} value={down}
          onChange={(e) => setDown(Number(e.target.value))}
          className="w-full accent-ochre" />
      </Field>

      <Field label={t("quote_term")} value={`${term} ${t("financing_months")}`}>
        <input type="range" min={12} max={120} step={12} value={term}
          onChange={(e) => setTerm(Number(e.target.value))}
          className="w-full accent-ochre" />
      </Field>

      <p className="mt-4 p-3 bg-obsidian border border-steel text-xs text-alabaster/60 leading-relaxed">
        {t("financing_no_interest_note")}
      </p>

      <Link to="/financing" className="mt-4 block text-center w-full py-3 border border-ochre text-ochre font-semibold hover:bg-ochre hover:text-obsidian transition-colors">
        {t("quote_get_qualified")}
      </Link>
      <p className="mt-3 font-mono-tech text-[10px] text-alabaster/40 text-center">
        {t("quote_disclaimer")}
      </p>
    </div>
  );
}

function Field({ label, value, children }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{label}</span>
        <span className="font-mono-tech text-xs text-alabaster">{value}</span>
      </div>
      {children}
    </div>
  );
}