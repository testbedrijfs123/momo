import React from "react";
import { X } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/lib/i18n";

export default function InventoryFilters({
  makes, filters, setFilters, sort, setSort, resultCount, onReset, category, setCategory,
}) {
  const { t } = useTranslation();
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  const active =
    filters.make !== "all" || filters.year !== "all" || filters.price !== "all" || category !== "all";

  return (
    <div className="sticky top-20 z-30 bg-obsidian/90 backdrop-blur-md border-y border-steel">
      <div className="w-full px-6 lg:px-12 py-4 flex flex-wrap items-center gap-3">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-alabaster/50 mr-2">
          {resultCount} {t("inventory_results")}
        </span>

        <FilterSelect label={t("inventory_category_all")} value={category} onChange={setCategory}
          options={[
            { value: "all", label: t("inventory_category_all") },
            { value: "personen", label: t("inventory_category_personen") },
            { value: "bedrijfs", label: t("inventory_category_bedrijfs") },
            { value: "vrachtwagens", label: t("inventory_category_vrachtwagens") },
          ]} />

        <FilterSelect label={t("inventory_filter_make")} value={filters.make} onChange={(v) => update("make", v)}
          options={[{ value: "all", label: t("inventory_filter_all") }, ...makes.map((m) => ({ value: m, label: m }))]} />

        <FilterSelect label={t("inventory_filter_year")} value={filters.year} onChange={(v) => update("year", v)}
          options={[
            { value: "all", label: t("inventory_filter_all") },
            { value: "2024", label: "2024+" },
            { value: "2022", label: "2022+" },
            { value: "2020", label: "2020+" },
          ]} />

        <FilterSelect label={t("inventory_filter_price")} value={filters.price} onChange={(v) => update("price", v)}
          options={[
            { value: "all", label: t("inventory_filter_all") },
            { value: "0-50000", label: "€0 – €50k" },
            { value: "50000-100000", label: "€50k – €100k" },
            { value: "100000-200000", label: "€100k – €200k" },
            { value: "200000-99999999", label: "€200k+" },
          ]} />

        <div className="ml-auto flex items-center gap-3">
          {active && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-widest text-ochre hover:text-ochre/80 h-11 px-2"
            >
              <X className="w-3.5 h-3.5" /> {t("inventory_reset")}
            </button>
          )}
          <FilterSelect label={t("inventory_sort")} value={sort} onChange={setSort}
            options={[
              { value: "-created_date", label: t("inventory_sort_newest") },
              { value: "price", label: t("inventory_sort_price_low") },
              { value: "-price", label: t("inventory_sort_price_high") },
              { value: "-year", label: t("inventory_sort_year") },
              { value: "mileage", label: t("inventory_sort_mileage") },
            ]} />
        </div>
      </div>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-11 min-w-[140px] bg-card border-steel text-alabaster font-mono-tech text-xs uppercase tracking-wider focus:ring-ochre">
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent className="bg-card border-steel text-alabaster">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} className="font-mono-tech text-xs uppercase tracking-wider focus:bg-steel focus:text-ochre">
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}