import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/common/PageHeader";
import { useTranslation } from "@/lib/i18n";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2, Loader2 } from "lucide-react";

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.entities.FinancingApplication.create({
      full_name: form.full_name,
      email: form.email,
      phone: form.phone,
      notes: `[Contact] ${form.notes}`,
      status: "new",
    });
    setSubmitting(false);
    setDone(true);
  };

  const info = [
    { icon: MapPin, label: t("contact_address"), value: t("contact_address_value") },
    { icon: Phone, label: t("contact_phone"), value: "+31 6 38624600", href: "tel:+31638624600" },
    { icon: Mail, label: t("contact_email"), value: "info@kalajiautomotive.nl", href: "mailto:info@kalajiautomotive.nl" },
    { icon: Clock, label: t("contact_hours"), value: t("contact_hours_value") },
  ];

  return (
    <div>
      <PageHeader eyebrow={t("contact_eyebrow")} title={t("contact_title")} subtitle={t("contact_subtitle")} />
      <div className="w-full px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          {info.map((i) => (
            <div key={i.label} className="flex gap-4 p-6 bg-card border border-steel">
              <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-ochre/40">
                <i.icon className="w-5 h-5 text-ochre" />
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-widest text-alabaster/50">{i.label}</p>
                {i.href ? (
                  <a href={i.href} className="text-alabaster hover:text-ochre transition-colors">{i.value}</a>
                ) : (
                  <p className="text-alabaster">{i.value}</p>
                )}
              </div>
            </div>
          ))}
          <a href="https://wa.me/31638624600" target="_blank" rel="noreferrer"
            className="flex items-center gap-3 p-6 bg-card border border-steel hover:border-ochre transition-colors">
            <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-ochre/40">
              <MessageCircle className="w-5 h-5 text-ochre" />
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-alabaster/50">{t("contact_whatsapp")}</p>
              <p className="text-alabaster">+31 6 38624600</p>
            </div>
          </a>
        </div>

        <div className="bg-card border border-steel p-8">
          {done ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-14 h-14 text-ochre mx-auto" />
              <h3 className="mt-6 text-2xl font-bold text-alabaster">{t("contact_form_success_title")}</h3>
              <p className="mt-3 text-alabaster/60">{t("contact_form_success_desc")}</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <h3 className="text-xl font-bold text-alabaster mb-2">{t("contact_form_title")}</h3>
              <Input label={t("contact_form_name")} required value={form.full_name} onChange={(v) => update("full_name", v)} />
              <Input label={t("contact_form_email")} type="email" required value={form.email} onChange={(v) => update("email", v)} />
              <Input label={t("contact_form_phone")} value={form.phone} onChange={(v) => update("phone", v)} />
              <div>
                <label className="font-mono-tech text-xs uppercase tracking-wider text-alabaster/60">{t("contact_form_message")}</label>
                <textarea rows={4} value={form.notes} onChange={(e) => update("notes", e.target.value)}
                  className="mt-2 w-full px-4 py-3 bg-obsidian border border-steel text-alabaster focus:border-ochre focus:outline-none" />
              </div>
              <button type="submit" disabled={submitting}
                className="w-full py-4 bg-ochre text-obsidian font-semibold hover:bg-ochre/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />} {t("contact_form_submit")}
              </button>
            </form>
          )}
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