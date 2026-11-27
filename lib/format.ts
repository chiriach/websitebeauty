// Small helpers shared by several pages.

// Prices are stored in bani: 150000 -> "1.500 lei"
export function formatPret(bani: number) {
  return `${(bani / 100).toLocaleString("ro-RO")} lei`;
}

// 2026-11-27 -> "27 noiembrie 2026"
export function formatData(date: Date) {
  return date.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });
}

// Used when a course has no photo yet.
export const COURSE_PLACEHOLDER_IMAGE = "/thumbnail.jpeg";

// WhatsApp contact (international format, no "+" and no leading 0).
export const WHATSAPP_URL = "https://wa.me/40769057471";
