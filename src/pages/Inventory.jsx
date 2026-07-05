import React, { useState, useEffect, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { useTranslation } from "@/lib/i18n";
import CarCard from "@/components/cars/CarCard";
import InventoryFilters from "@/components/cars/InventoryFilters";
import { SearchX } from "lucide-react";

export default function Inventory() {
  const { t } = useTranslation();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("-created_date");
  const [filters, setFilters] = useState({ make: "all", year: "all", price: "all" });
  const [category, setCategory] = useState("all");
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const cat = params.get("category");
        if (cat) setCategory(cat);
        const list = await base44.entities.Car.list("-created_date", 200);
        setCars(list.filter((c) => c.status !== "sold"));
        setError("");
      } catch (err) {
        setError(err?.message || t("inventory_empty_desc"));
        setCars([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [t]);

  const makes = useMemo(() => [...new Set(cars.map((c) => c.make))].sort(), [cars]);

  const filtered = useMemo(() => {
    let out = [...cars];
    if (category !== "all") out = out.filter((c) => c.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter((c) => `${c.year} ${c.make} ${c.model}`.toLowerCase().includes(q));
    }
    if (filters.make !== "all") out = out.filter((c) => c.make === filters.make);
    if (filters.year !== "all") out = out.filter((c) => c.year >= Number(filters.year));
    if (filters.price !== "all") {
      const [min, max] = filters.price.split("-").map(Number);
      out = out.filter((c) => c.price >= min && c.price <= max);
    }
    const dir = sort.startsWith("-") ? -1 : 1;
    const key = sort.replace("-", "");
    out.sort((a, b) => {
      const av = a[key] ?? 0, bv = b[key] ?? 0;
      if (typeof av === "string") return dir * av.localeCompare(bv);
      return dir * (av - bv);
    });
    return out;
  }, [cars, search, filters, sort, category]);

  return (
    <div className="pt-20">
      <div className="w-full px-6 lg:px-12 pt-16 pb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-px bg-ochre" />
          <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-ochre">
            {t("inventory_eyebrow")}
          </span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-alabaster">
          {t("inventory_title")}
        </h1>
        <div className="mt-8 max-w-md">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("inventory_search")}
            className="w-full h-12 px-4 bg-card border border-steel text-alabaster placeholder:text-alabaster/40 focus:border-ochre focus:outline-none focus:ring-1 focus:ring-ochre"
          />
        </div>
      </div>

      <InventoryFilters
        makes={makes}
        filters={filters}
        setFilters={setFilters}
        sort={sort}
        setSort={setSort}
        category={category}
        setCategory={setCategory}
        resultCount={filtered.length}
        onReset={() => { setFilters({ make: "all", year: "all", price: "all" }); setCategory("all"); }}
      />

      <div className="w-full px-6 lg:px-12 py-12 min-h-[50vh]">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-card border border-steel animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <SearchX className="w-12 h-12 text-alabaster/30" />
            <p className="mt-6 text-xl font-bold text-alabaster">{t("inventory_empty")}</p>
            <p className="mt-2 text-alabaster/50">{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <SearchX className="w-12 h-12 text-alabaster/30" />
            <p className="mt-6 text-xl font-bold text-alabaster">{t("inventory_empty")}</p>
            <p className="mt-2 text-alabaster/50">{t("inventory_empty_desc")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}