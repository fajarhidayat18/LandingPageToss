import { MENU_ITEMS } from "@/data/menu";

/** Nama menu eksklusif untuk satu cabang (mis. "Mie Pedas Lava"). */
export function exclusiveMenuNames(branchId: string): string[] {
  const names = MENU_ITEMS.filter(
    (i) => Array.isArray(i.availableBranches) && i.availableBranches.includes(branchId),
  ).map((i) =>
    i.name.replace(/ (Gurih|Manis)$/, "").replace(/ \(Kulit Renyah\)$/, ""),
  );
  return [...new Set(names)];
}

/** "Sabtu, 19 Des 2026" */
export function formatDateId(d: Date): string {
  return d.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Tanggal berikutnya (termasuk hari ini) dengan hari tertentu; 0=Minggu … 6=Sabtu. */
export function nextWeekday(from: Date, weekday: number): Date {
  const d = new Date(from);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + ((weekday - d.getDay() + 7) % 7));
  return d;
}
