import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Gauge, Fuel, Cog } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { fmtPrice, fmtMiles, carLabel } from "@/lib/format";

export default function CarCard({ car }) {
  const { t } = useTranslation();

  const statusClass =
    car.status === "available" ? "bg-emerald-500/20 text-emerald-400" :
    car.status === "reserved" ? "bg-amber-500/20 text-amber-400" :
    "bg-red-500/20 text-red-400";

  const statusLabel = car.status === "available" ? t("car_available") :
    car.status === "reserved" ? t("car_reserved") : t("car_sold");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link to={`/car/${car.id}`} className="group block bg-card border border-steel hover:border-ochre/50 transition-colors">
        <div className="relative aspect-[4/3] overflow-hidden bg-obsidian">
          {car.image ? (
            <img src={car.image} alt={carLabel(car)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-alabaster/20">
              <Cog className="w-12 h-12" />
            </div>
          )}
          <div className={`absolute top-4 ltr:left-4 rtl:right-4 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest ${statusClass}`}>
            {statusLabel}
          </div>
        </div>

        <div className="p-5">
          <p className="font-mono-tech text-xs text-ochre">{car.year} · {car.make}</p>
          <h3 className="mt-1 text-xl font-bold text-alabaster">{car.model}</h3>

          <div className="mt-4 flex gap-4 text-xs text-alabaster/50">
            <span className="flex items-center gap-1">
              <Gauge className="w-3 h-3" /> {fmtMiles(car.mileage)}
            </span>
            <span className="flex items-center gap-1">
              <Fuel className="w-3 h-3" /> {car.fuel_type || "—"}
            </span>
            <span className="flex items-center gap-1">
              <Cog className="w-3 h-3" /> {car.transmission || "—"}
            </span>
          </div>

          <div className="mt-5 pt-4 border-t border-steel flex items-end justify-between">
            <div>
              {car.monthly_lease_price ? (
                <>
                  <p className="font-mono-tech text-xs text-alabaster/50">{t("car_mileage")}</p>
                  <p className="font-mono-tech text-lg font-semibold text-ochre">
                    {fmtPrice(car.monthly_lease_price)}<span className="text-xs text-alabaster/50"> {t("car_monthly_lease")}</span>
                  </p>
                </>
              ) : (
                <p className="font-mono-tech text-lg font-semibold text-alabaster">{fmtPrice(car.price)}</p>
              )}
            </div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-ochre group-hover:translate-x-1 transition-transform">
              {t("car_view_details")} →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}