/** Helper format untuk aplikasi admin Sentra RSDI. */

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatIDR(value: number): string {
  return idrFormatter.format(value);
}

/** Format ringkas: Rp4,8 jt — untuk kartu ringkasan. */
export function formatIDRShort(value: number): string {
  if (value >= 1_000_000) {
    const jt = value / 1_000_000;
    return `Rp${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(jt)} jt`;
  }
  if (value >= 1_000) {
    return `Rp${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(value / 1000)} rb`;
  }
  return `Rp${value}`;
}

export function formatTanggal(value: string | Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

export function formatTanggalSingkat(value: string | Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

export function formatJam(value: string | Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}
