import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/common/PageHeader";
import LoanCalculator from "@/components/financing/LoanCalculator";
import { useTranslation } from "@/lib/i18n";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function Financing() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "", kvk_number: "", company_age: "",
    monthly_budget: "", down_payment: "", vehicle_type: "personen", duration: "", notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.entities.FinancingApplication.create({
      ...form,
      monthly_budget: Number(form.monthly_budget) || 0,
      down_payment: Number(form.down_payment) || 0,
      duration: Number(form.duration) || 0,
    });
    setSubmitting(false);
    setDone(true);
  };

  const ageOptions = [
    { value: "0-1", key: "age_0_1" }, { value: "1-2", key: "age_1_2" },
    { value: "3-5", key: "age_3_5" }, { value: "5-10", key: "age_5_10" },
    { value: "10+", key: "age_10_plus" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t("financing_eyebrow")}
        title={t("financing_title")}
        subtitle={t("financing_subtitle")}
      />
      <div className="w-full px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold text-alabaster mb-6">{t("financing_calculator_title")}</h2>
          <LoanCalculator />
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-alabaster mb-6">{t("financing_form_title")}</h2>
          <div className="bg-card border border-steel p-8">
            {done ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-14 h-14 text-ochre mx-auto" />
                <h3 className="mt-6 text-2xl font-bold text-alabaster">{t("financing_form_success_title")}</h3>
                <p className="mt-3 text-alabaster/60">{t("financing_form_success_desc")}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <Input label={t("financing_form_name")} required value={form.full_name} onChange={(v) => update("full_name", v)} />
                <Input label={t("financing_form_email")} type="email" required value={form.email} onChange={(v) => update("email", v)} />
                <Input label={t("financing_form_phone")} value={form.phone} onChange={(v) => update("phone", v)} />
                <Input label={t("financing_form_kvk")} value={form.kvk_number} onChange={(v) => update("kvk_number", v)} />

                <SelectField label={t("financing_form_company_age")} value={form.company_age} onChange={(v) => update("company_age", v)} required
                  options={ageOptions.map((o) => ({ value: o.value, label: t(o.key) }))} />

                <SelectField label={t("financing_form_vehicle_type")} value={form.vehicle_type} onChange={(v) => update("vehicle_type", v)}
                  options={[
                    { value: "personen", label: t("cat_personen_title") },
                    { value: "bedrijfs", label: t("cat_bedrijfs_title") },
                    { value: "vrachtwagens", label: t("cat_vrachtwagens_title") },
                  ]} />

                <Input label={t("financing_form_budget")} type="number" value={form.monthly_budget} onChange={(v) => update("monthly_budget", v)} />
                <Input label={t("financing_form_down")} type="number" value={form.down_payment} onChange={(v) => update("down_payment", v)} />

                <SelectField label={t("financing_form_duration")} value={form.duration} onChange={(v) => update("duration", v)}
                  options={Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: t(`duration_${i + 1}`) }))} />

                <div>
                  <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{t("financing_form_notes")}</label>
                  <textarea rows={3} value={form.notes} onChange={(e) => update("notes", e.target.value)}
                    className="mt-2 w-full px-4 py-3 bg-obsidian border border-steel text-alabaster focus:border-ochre focus:outline-none" />
                </div>

                <button type="submit" disabled={submitting}
                  className="w-full py-4 bg-ochre text-obsidian font-semibold hover:bg-ochre/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {t("financing_form_submit")}
                </button>
                <p className="font-mono-tech text-[10px] text-alabaster/40 text-center">{t("financing_form_disclaimer")}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, type = "text", value, onChange, required }) {
  return (
    <div>
      <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">
        {label}{required && <span className="text-ochre"> *</span>}
      </label>
      <input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full h-12 px-4 bg-obsidian border border-steel text-alabaster focus:border-ochre focus:outline-none" />
    </div>
  );
}

function SelectField({ label, value, onChange, options, required }) {
  return (
    <div>
      <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">
        {label}{required && <span className="text-ochre"> *</span>}
      </label>
      <select value={value} onChange={(e) => onChange(e.target.value)} required={required}
        className="mt-2 w-full h-12 px-4 bg-obsidian border border-steel text-alabaster focus:border-ochre focus:outline-none">
        <option value="" disabled selected>—</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}