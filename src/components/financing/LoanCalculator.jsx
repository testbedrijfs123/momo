import React, { useState } from "react";
import { monthlyPayment } from "@/lib/loan";
import { fmtPrice } from "@/lib/format";
import { useTranslation } from "@/lib/i18n";

export default function LoanCalculator() {
  const { t } = useTranslation();
  const [price, setPrice] = useState(45000);
  const [down, setDown] = useState(5000);
  const [rate, setRate] = useState(0);
  const [term, setTerm] = useState(48);

  const payment = monthlyPayment(price, down, rate, term);
  const financed = Math.max(0, price - down);
  const totalPaid = payment * term;
  const totalInterest = totalPaid - financed;

  return (
    <div className="bg-card border border-steel p-8 lg:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <NumberField label={t("financing_vehicle_price")} value={price} onChange={setPrice} min={5000} max={500000} step={1000} />
        <NumberField label={t("financing_down_payment")} value={down} onChange={setDown} min={0} max={price} step={500} />
        <NumberField label={t("financing_interest_rate")} value={rate} onChange={setRate} min={0} max={20} step={0.1} suffix="%" />
        <div>
          <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{t("financing_loan_term")}</label>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {[12, 24, 48, 72].map((tm) => (
              <button key={tm} onClick={() => setTerm(tm)}
                className={`h-11 font-mono-tech text-sm border transition-colors ${
                  term === tm ? "bg-ochre text-obsidian border-ochre" : "border-steel text-alabaster/70 hover:border-ochre"
                }`}>
                {tm} {t("months_suffix")}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 pt-8 border-t border-steel grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-ochre">{t("financing_est_monthly")}</p>
          <p className="font-mono-tech text-5xl font-semibold text-alabaster mt-2">
            {fmtPrice(Math.round(payment))}
          </p>
        </div>
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-alabaster/50">{t("financing_amount_financed")}</p>
          <p className="font-mono-tech text-2xl font-semibold text-alabaster mt-2">{fmtPrice(financed)}</p>
        </div>
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-alabaster/50">{t("financing_total_interest")}</p>
          <p className="font-mono-tech text-2xl font-semibold text-alabaster mt-2">{fmtPrice(Math.round(totalInterest))}</p>
        </div>
      </div>

      <p className="mt-6 p-4 bg-obsidian border border-steel text-sm text-alabaster/60 leading-relaxed">
        {t("financing_no_interest_note")}
      </p>
    </div>
  );
}

function NumberField({ label, value, onChange, min, max, step, suffix }) {
  return (
    <div>
      <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{label}</label>
      <div className="mt-3 flex items-center bg-obsidian border border-steel focus-within:border-ochre">
        {!suffix && <span className="pl-4 font-mono-tech text-alabaster/50">€</span>}
        <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-12 px-3 bg-transparent text-alabaster font-mono-tech focus:outline-none" />
        {suffix && <span className="pr-4 font-mono-tech text-alabaster/50">{suffix}</span>}
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))} className="w-full mt-3 accent-ochre" />
    </div>
  );
}