import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/common/PageHeader";
import { carLabel } from "@/lib/format";
import { useTranslation } from "@/lib/i18n";
import { CheckCircle2, Loader2, ShieldCheck, CreditCard } from "lucide-react";

const TIMES = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];
const DEPOSIT = 250;

export default function BookTestDrive() {
  const { t } = useTranslation();
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({
    car_id: "", full_name: "", email: "", phone: "",
    preferred_date: "", preferred_time: "", notes: "", deposit: true,
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    (async () => {
      const list = await base44.entities.Car.list("-created_date", 200);
      setCars(list.filter((c) => c.status !== "sold"));
      const params = new URLSearchParams(window.location.search);
      const pre = params.get("car");
      if (pre) setForm((f) => ({ ...f, car_id: pre }));
    })();
  }, []);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const car = cars.find((c) => c.id === form.car_id);
    await base44.entities.TestDrive.create({
      car_id: form.car_id,
      car_label: car ? carLabel(car) : "",
      full_name: form.full_name,
      email: form.email,
      phone: form.phone,
      preferred_date: form.preferred_date,
      preferred_time: form.preferred_time,
      notes: form.notes,
      deposit_paid: form.deposit,
      deposit_amount: form.deposit ? DEPOSIT : 0,
      status: "pending",
    });
    setSubmitting(false);
    setDone(true);
  };

  if (done) {
    return (
      <div>
        <PageHeader eyebrow={t("book_eyebrow")} title={t("book_success_title")} />
        <div className="w-full px-6 lg:px-12 py-24 text-center">
          <CheckCircle2 className="w-16 h-16 text-ochre mx-auto" />
          <h2 className="mt-8 text-3xl font-bold text-alabaster">{t("book_success_title")}</h2>
          <p className="mt-4 text-alabaster/60 max-w-md mx-auto">
            {form.deposit ? t("book_success_deposit") : t("book_success_no_deposit")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow={t("book_eyebrow")} title={t("book_title")} subtitle={t("book_subtitle")} />
      <div className="w-full px-6 lg:px-12 py-16 max-w-3xl">
        <form onSubmit={submit} className="space-y-8">
          <div>
            <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{t("book_select_vehicle")} *</label>
            <select required value={form.car_id} onChange={(e) => update("car_id", e.target.value)}
              className="mt-2 w-full h-12 px-4 bg-obsidian border border-steel text-alabaster focus:border-ochre focus:outline-none">
              <option value="">{t("book_choose")}</option>
              {cars.map((c) => <option key={c.id} value={c.id}>{carLabel(c)}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label={t("book_full_name")} required value={form.full_name} onChange={(v) => update("full_name", v)} />
            <Input label={t("book_email")} type="email" required value={form.email} onChange={(v) => update("email", v)} />
            <Input label={t("book_phone")} value={form.phone} onChange={(v) => update("phone", v)} />
            <Input label={t("book_date")} type="date" required value={form.preferred_date} onChange={(v) => update("preferred_date", v)} />
          </div>

          <div>
            <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{t("book_time")} *</label>
            <div className="mt-3 grid grid-cols-3 sm:grid-cols-7 gap-2">
              {TIMES.map((tm) => (
                <button key={tm} type="button" onClick={() => update("preferred_time", tm)}
                  className={`h-11 font-mono-tech text-sm border transition-colors ${
                    form.preferred_time === tm ? "bg-ochre text-obsidian border-ochre" : "border-steel text-alabaster/70 hover:border-ochre"
                  }`}>
                  {tm}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{t("book_notes")}</label>
            <textarea rows={3} value={form.notes} onChange={(e) => update("notes", e.target.value)}
              className="mt-2 w-full px-4 py-3 bg-obsidian border border-steel text-alabaster focus:border-ochre focus:outline-none" />
          </div>

          <div className="bg-card border border-steel p-6">
            <label className="flex items-start gap-4 cursor-pointer">
              <input type="checkbox" checked={form.deposit} onChange={(e) => update("deposit", e.target.checked)}
                className="mt-1 w-5 h-5 accent-ochre" />
              <div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-ochre" />
                  <span className="font-semibold text-alabaster">
                    {t("book_deposit_title")} €{DEPOSIT} {t("book_refundable")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-alabaster/60">{t("book_deposit_desc")}</p>
                <p className="mt-3 flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-alabaster/40">
                  <ShieldCheck className="w-3.5 h-3.5" /> {t("book_deposit_secure")}
                </p>
              </div>
            </label>
          </div>

          <button type="submit" disabled={submitting || !form.preferred_time}
            className="w-full py-4 bg-ochre text-obsidian font-semibold hover:bg-ochre/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {form.deposit ? `${t("book_confirm_deposit")} €${DEPOSIT}` : t("book_confirm")}
          </button>
        </form>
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