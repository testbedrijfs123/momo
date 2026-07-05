export function fmtPrice(value, currency = "€") {
  if (value == null || isNaN(value)) return "—";
  return `${currency} ${Number(value).toLocaleString("nl-NL")}`;
}

export function fmtMiles(value) {
  if (value == null || isNaN(value)) return "—";
  return `${Number(value).toLocaleString("nl-NL")} km`;
}

export function carLabel(car) {
  if (!car) return "";
  return `${car.year} ${car.make} ${car.model}`;
}