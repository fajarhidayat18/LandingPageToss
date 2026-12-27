"use client";

import { Check, Users } from "lucide-react";
import { ModalShell } from "@/components/ui/ModalShell";
import { selectBranch, useTossStore } from "@/store/useTossStore";
import type { Seat3DSelection } from "@/types/toss";

type Zone = Seat3DSelection["zone"];

interface TableDef {
  code: string; // tanpa '#'
  x: number;
  y: number;
  size: number;
  max: number;
  capacity: string;
}

interface ZoneDef {
  zone: Zone;
  short: string;
  x: number;
  y: number;
  w: number;
  h: number;
  floor: string; // kelas fill/stroke
  tables: TableDef[];
}

/**
 * Denah ilustratif (placeholder) — samakan dengan tata letak asli tiap cabang
 * saat data denah resmi tersedia.
 */
const ZONES: ZoneDef[] = [
  {
    zone: "Indoor Full AC / WFC",
    short: "Indoor AC / WFC",
    x: 0,
    y: 0,
    w: 5,
    h: 4,
    floor: "fill-accent-soft stroke-border-default",
    tables: [
      { code: "W1", x: 0.7, y: 0.7, size: 0.8, max: 2, capacity: "1–2 Orang" },
      { code: "W2", x: 2.1, y: 0.7, size: 0.8, max: 2, capacity: "1–2 Orang" },
      { code: "W3", x: 3.5, y: 0.7, size: 0.9, max: 4, capacity: "2–4 Orang" },
      { code: "W4", x: 0.7, y: 2.4, size: 0.9, max: 4, capacity: "2–4 Orang" },
      { code: "W5", x: 2.1, y: 2.4, size: 0.9, max: 4, capacity: "2–4 Orang" },
      { code: "W6", x: 3.5, y: 2.4, size: 0.9, max: 4, capacity: "2–4 Orang" },
    ],
  },
  {
    zone: "Meja Keluarga & Grup Besar",
    short: "Keluarga & Grup",
    x: 5.6,
    y: 0,
    w: 5.4,
    h: 4,
    floor: "fill-secondary-soft stroke-border-warm",
    tables: [
      { code: "F1", x: 6.2, y: 0.6, size: 1, max: 6, capacity: "4–6 Orang" },
      { code: "F2", x: 7.7, y: 0.6, size: 1, max: 6, capacity: "4–6 Orang" },
      { code: "F3", x: 9.2, y: 0.6, size: 1, max: 6, capacity: "4–6 Orang" },
      { code: "G1", x: 6.2, y: 2.3, size: 1.3, max: 12, capacity: "8–12 Orang" },
      { code: "G2", x: 8.4, y: 2.3, size: 1.3, max: 12, capacity: "8–12 Orang" },
    ],
  },
  {
    zone: "Kids Corner",
    short: "Kids Corner",
    x: 0,
    y: 4.6,
    w: 5,
    h: 3,
    floor: "fill-surface-subtle stroke-border-default",
    tables: [
      { code: "K1", x: 0.7, y: 5.4, size: 0.9, max: 5, capacity: "3–5 Orang" },
      { code: "K2", x: 2.1, y: 5.4, size: 0.9, max: 5, capacity: "3–5 Orang" },
      { code: "K3", x: 3.5, y: 5.4, size: 0.9, max: 5, capacity: "3–5 Orang" },
    ],
  },
];

const KASIR = { x: 5.6, y: 4.6, w: 5.4, h: 3 };

const T = 36; // setengah lebar ubin isometrik (px)
const P = (x: number, y: number, z = 0): [number, number] => [(x - y) * T, ((x + y) * T) / 2 - z];
const pts = (list: Array<[number, number]>) => list.map((p) => p.join(",")).join(" ");
const floorPoly = (x: number, y: number, w: number, h: number) =>
  pts([P(x, y), P(x + w, y), P(x + w, y + h), P(x, y + h)]);

const ALL_TABLES = ZONES.flatMap((z) => z.tables.map((t) => ({ ...t, zone: z.zone }))).sort(
  (a, b) => a.x + a.y - (b.x + b.y), // painter's order: belakang → depan
);

function Table({
  t,
  zone,
  selected,
  onPick,
}: {
  t: TableDef;
  zone: Zone;
  selected: boolean;
  onPick: () => void;
}) {
  const H = 14;
  const { x, y, size: w } = t;
  const [cx, cy] = P(x + w / 2, y + w / 2, H);
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`Meja ${t.code}, ${zone}, ${t.capacity}${selected ? ", terpilih" : ""}`}
      onClick={onPick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPick();
        }
      }}
      className="group cursor-pointer outline-none focus-visible:[&>polygon:first-of-type]:stroke-focus-ring"
    >
      {/* sisi kiri-depan & kanan-depan */}
      <polygon
        points={pts([P(x, y + w, H), P(x + w, y + w, H), P(x + w, y + w, 0), P(x, y + w, 0)])}
        className={`stroke-border-default stroke-[0.5] ${selected ? "fill-accent-hover" : "fill-border-subtle"}`}
      />
      <polygon
        points={pts([P(x + w, y, H), P(x + w, y + w, H), P(x + w, y + w, 0), P(x + w, y, 0)])}
        className={`stroke-border-default stroke-[0.5] ${selected ? "fill-accent-active" : "fill-border-default"}`}
      />
      <polygon
        points={pts([P(x, y, H), P(x + w, y, H), P(x + w, y + w, H), P(x, y + w, H)])}
        className={`stroke-border-default stroke-1 transition-colors ${
          selected ? "fill-accent-primary" : "fill-surface-light group-hover:fill-accent-soft"
        }`}
      />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        style={{ fontSize: 11, fontWeight: 700 }}
        className={`pointer-events-none select-none font-display ${
          selected ? "fill-surface-light" : "fill-text-primary"
        }`}
      >
        {t.code}
      </text>
    </g>
  );
}

export function SeatPicker3DModal() {
  const open = useTossStore((s) => s.activeModal?.kind === "seat");
  const close = useTossStore((s) => s.closeModal);
  const branch = useTossStore(selectBranch);
  const seat = useTossStore((s) => s.seat3D);
  const setSeat = useTossStore((s) => s.setSeat3D);
  const guests = useTossStore((s) => s.bookingDraft.guests);

  const pick = (t: TableDef, zone: Zone) => {
    const code = `#${t.code}`;
    if (seat?.tableCode === code && seat.zone === zone) {
      setSeat(undefined);
    } else {
      setSeat({ zone, tableCode: code, capacityLabel: t.capacity });
    }
  };

  const selectedDef = seat
    ? ALL_TABLES.find((t) => `#${t.code}` === seat.tableCode && t.zone === seat.zone)
    : undefined;
  const tooSmall = selectedDef ? selectedDef.max < guests : false;

  return (
    <ModalShell
      open={open}
      onClose={close}
      eyebrow="JELAJAH 3D • DENAH MEJA"
      title={`Pilih Meja — ${branch.name}`}
      titleId="seat-modal-title"
    >
      <div className="flex flex-col gap-4 p-6">
        <p className="text-sm text-text-muted">
          Klik meja pada denah isometrik. Pilihanmu langsung masuk ke formulir reservasi dan pesan
          WhatsApp. Denah bersifat ilustratif.
        </p>

        <ul className="flex flex-wrap gap-2" aria-label="Keterangan area">
          {ZONES.map((z) => (
            <li
              key={z.zone}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-light px-3 py-1 text-xs font-semibold"
            >
              <span
                aria-hidden
                className={`size-3 rounded-sm border ${
                  z.zone === "Indoor Full AC / WFC"
                    ? "border-border-default bg-accent-soft"
                    : z.zone === "Kids Corner"
                      ? "border-border-default bg-surface-subtle"
                      : "border-border-warm bg-secondary-soft"
                }`}
              />
              {z.zone}
            </li>
          ))}
        </ul>

        <div className="overflow-hidden rounded-card border border-border-subtle bg-canvas p-2">
          <svg
            viewBox="-290 -30 700 400"
            role="group"
            aria-label="Denah isometrik meja TOSS"
            className="mx-auto h-auto w-full max-w-[640px]"
          >
            {ZONES.map((z) => (
              <polygon
                key={z.zone}
                points={floorPoly(z.x, z.y, z.w, z.h)}
                className={`${z.floor} stroke-[1.5]`}
              />
            ))}
            <polygon
              points={floorPoly(KASIR.x, KASIR.y, KASIR.w, KASIR.h)}
              className="fill-border-subtle stroke-border-default stroke-[1.5]"
            />
            <text
              x={P(KASIR.x + KASIR.w / 2, KASIR.y + KASIR.h / 2)[0]}
              y={P(KASIR.x + KASIR.w / 2, KASIR.y + KASIR.h / 2)[1] + 4}
              textAnchor="middle"
              style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em" }}
              className="select-none fill-text-muted font-display"
            >
              KASIR &amp; PINTU MASUK
            </text>
            {ALL_TABLES.map((t) => (
              <Table
                key={`${t.zone}-${t.code}`}
                t={t}
                zone={t.zone}
                selected={seat?.tableCode === `#${t.code}` && seat.zone === t.zone}
                onPick={() => pick(t, t.zone)}
              />
            ))}
          </svg>
        </div>

        <div
          role="status"
          aria-live="polite"
          className="rounded-card border border-border-warm bg-secondary-soft p-4 text-sm text-text-warm-dark"
        >
          {seat ? (
            <>
              <p className="flex items-center gap-2 font-display text-base font-bold">
                <Check className="size-4" aria-hidden /> {seat.zone} • Meja {seat.tableCode}
              </p>
              <p className="mt-1 flex items-center gap-2">
                <Users className="size-4" aria-hidden /> Kapasitas {seat.capacityLabel}
              </p>
              {tooSmall ? (
                <p className="mt-2 font-semibold">
                  Perhatian: kamu memesan untuk {guests} orang, meja ini maksimal {selectedDef?.max}{" "}
                  orang. Pertimbangkan meja yang lebih besar.
                </p>
              ) : null}
            </>
          ) : (
            <p>Belum ada meja dipilih. Reservasi tetap bisa dikirim tanpa memilih meja.</p>
          )}
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          {seat ? (
            <button
              type="button"
              onClick={() => setSeat(undefined)}
              className="rounded-lg border-[1.5px] border-accent-primary px-5 py-2.5 font-display text-sm font-semibold text-accent-primary hover:bg-accent-soft"
            >
              Hapus Pilihan
            </button>
          ) : null}
          <button
            type="button"
            onClick={close}
            className="rounded-lg bg-accent-primary px-6 py-2.5 font-display text-sm font-semibold text-surface-light transition-colors hover:bg-accent-hover active:bg-accent-active"
          >
            {seat ? "Pakai Meja Ini" : "Tutup"}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
