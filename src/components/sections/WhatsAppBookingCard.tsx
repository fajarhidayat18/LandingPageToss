"use client";

import { BadgeCheck, Calendar, Minus, Plus, ReceiptText } from "lucide-react";
import Image from "next/image";
import { useId, useState, useSyncExternalStore } from "react";
import { BRANCHES } from "@/data/branches";
import { formatRupiahShort } from "@/data/menu";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { formatDateId } from "@/lib/branchInfo";
import {
  selectBranch,
  selectCartCount,
  selectCartTotal,
  useTossStore,
} from "@/store/useTossStore";

const TIME_SLOTS = ["11:00", "14:00", "17:00", "19:00", "21:00"];

interface DayTile {
  key: string;
  offset: number;
  weekdayShort: string;
  dayNum: string;
  monthShort: string;
  fullLabel: string;
}

const FALLBACK_DAY_TILES: DayTile[] = [
  { key: "d0", offset: 0, weekdayShort: "HARI INI", dayNum: "—", monthShort: "WIB", fullLabel: "" },
  { key: "d1", offset: 1, weekdayShort: "BESOK", dayNum: "—", monthShort: "WIB", fullLabel: "" },
  { key: "d2", offset: 2, weekdayShort: "+2 HARI", dayNum: "—", monthShort: "WIB", fullLabel: "" },
  { key: "d3", offset: 3, weekdayShort: "+3 HARI", dayNum: "—", monthShort: "WIB", fullLabel: "" },
  { key: "d4", offset: 4, weekdayShort: "+4 HARI", dayNum: "—", monthShort: "WIB", fullLabel: "" },
];

function buildUpcomingDays(): DayTile[] {
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  return Array.from({ length: 5 }, (_, offset) => {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    return {
      key: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
      offset,
      weekdayShort:
        offset === 0
          ? "HARI INI"
          : d
              .toLocaleDateString("id-ID", { weekday: "short" })
              .replace(".", "")
              .toUpperCase(),
      dayNum: String(d.getDate()).padStart(2, "0"),
      monthShort: d
        .toLocaleDateString("id-ID", { month: "short" })
        .replace(".", "")
        .toUpperCase(),
      fullLabel: formatDateId(d),
    };
  });
}

const subscribeNoop = () => () => {};
let cachedClientDays: DayTile[] | null = null;
function getClientDayTiles(): DayTile[] {
  if (!cachedClientDays) cachedClientDays = buildUpcomingDays();
  return cachedClientDays;
}
function getServerDayTiles(): DayTile[] {
  return FALLBACK_DAY_TILES;
}

export function WhatsAppBookingCard() {
  const uid = useId();
  const branch = useTossStore(selectBranch);
  const setBranch = useTossStore((s) => s.setBranch);
  const draft = useTossStore((s) => s.bookingDraft);
  const update = useTossStore((s) => s.updateBooking);
  const seat = useTossStore((s) => s.seat3D);
  const openModal = useTossStore((s) => s.openModal);
  const count = useTossStore(selectCartCount);
  const total = useTossStore(selectCartTotal);
  const lineCount = useTossStore((s) => s.cart.length);
  const { url, issues } = useWhatsApp();

  const dayTiles = useSyncExternalStore(
    subscribeNoop,
    getClientDayTiles,
    getServerDayTiles,
  );
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);
  const [dateError, setDateError] = useState("");
  const [showIssues, setShowIssues] = useState(false);

  const pickDayTile = (tile: DayTile) => {
    setSelectedDayKey(tile.key);
    setDateError("");
    if (tile.fullLabel) {
      update({ dateLabel: tile.fullLabel });
      return;
    }
    const d = new Date();
    d.setDate(d.getDate() + tile.offset);
    update({ dateLabel: formatDateId(d) });
  };

  const onDateInput = (value: string) => {
    if (!value) return;
    const [y, m, d] = value.split("-").map(Number);
    const picked = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (picked < today) {
      setDateError("Tanggal sudah lewat — pilih hari ini atau setelahnya.");
      return;
    }
    setDateError("");
    setSelectedDayKey(null);
    update({ dateLabel: formatDateId(picked) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (issues.length > 0) {
      setShowIssues(true);
      return;
    }
    setShowIssues(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isExtraBranchSelected = BRANCHES.findIndex((b) => b.id === branch.id) >= 4;
  const previewImage =
    seat?.zone === "Meja Keluarga & Grup Besar"
      ? STITCH_IMAGES.spaceFamilyGroup
      : seat?.zone === "Kids Corner"
        ? STITCH_IMAGES.spaceKidsCorner
        : STITCH_IMAGES.spaceIndoorWfc;

  return (
    <section
      id="reservasi"
      aria-labelledby="reservasi-title"
      className="bg-surface-light py-12 md:py-20"
    >
      {/* Anchor alias #pesan-meja */}
      <div id="pesan-meja" className="-mt-20 pt-20" aria-hidden />

      <div className="mx-auto w-full max-w-toss px-5 md:px-12">
        {/* Kartu Split Poseidon Gelap (#112B46) ala video 00:33–00:37 */}
        <div className="grid grid-cols-1 overflow-hidden rounded-card-lg border border-accent-hover bg-accent-active text-surface-light shadow-modal lg:grid-cols-12">
          {/* Panel Kiri: Foto Atmosfer Ruang + Info Cabang */}
          <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden lg:col-span-5 lg:min-h-[540px]">
            <Image
              src={previewImage}
              alt={`${seat?.zone ?? "Indoor Full AC / WFC"} — ${branch.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-accent-active via-accent-active/45 to-accent-active/20"
            />

            <div className="relative z-10 flex items-center justify-between p-5 lg:p-7">
              <span className="rounded-full border border-border-warm/70 bg-accent-active/85 px-3 py-1 font-label text-label-sm uppercase text-border-warm">
                {branch.name}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-surface-light px-2.5 py-1 font-label text-label-sm text-accent-primary">
                <BadgeCheck className="size-3.5" aria-hidden />
                Konfirmasi WA Cepat
              </span>
            </div>

            <div className="relative z-10 mt-auto flex flex-col gap-1.5 p-5 lg:p-7">
              <span className="font-label text-label-sm uppercase text-border-warm">
                AREA &amp; LOKASI TERPILIH
              </span>
              <p className="font-headline text-title-lg !text-surface-light md:text-headline-md">
                {seat ? `${seat.zone} (${seat.tableCode})` : "Indoor Full AC / WFC"}
              </p>
              <p className="font-body text-body-md text-accent-soft">
                {branch.address} • {branch.hoursWeekday}
              </p>
            </div>
          </div>

          {/* Panel Kanan: Form Reservasi Gelap Modern */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5 p-5 md:p-8 lg:col-span-7 lg:p-10"
          >
            <div className="flex flex-col gap-1">
              <h2
                id="reservasi-title"
                className="font-headline text-headline-lg-mobile uppercase !text-surface-light md:text-headline-lg"
              >
                Pesan Meja Sekarang.
              </h2>
              <p className="font-body text-body-md text-accent-soft">
                Pilih cabang, tanggal, dan jam nongkrong — langsung terkirim ke WhatsApp kasir.
              </p>
            </div>

            {/* Pilih Cabang (>4 Lokasi) */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-border-warm">
                Pilih Cabang
              </span>
              <div className="flex flex-wrap gap-2">
                {BRANCHES.slice(0, 4).map((b) => {
                  const isActive = b.id === branch.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setBranch(b.id)}
                      className={`rounded-lg px-3.5 py-2 font-label text-label-md transition-colors ${
                        isActive
                          ? "bg-surface-light text-accent-primary shadow-card"
                          : "border border-accent-hover bg-accent-primary/65 text-surface-light hover:border-border-warm"
                      }`}
                    >
                      {b.name.replace("TOSS ", "")}
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => openModal({ kind: "branch" })}
                  className={`rounded-lg border px-3.5 py-2 font-label text-label-md transition-colors ${
                    isExtraBranchSelected
                      ? "border-border-warm bg-secondary text-surface-light"
                      : "border-border-warm/70 bg-accent-primary/40 text-border-warm hover:bg-accent-primary"
                  }`}
                >
                  {isExtraBranchSelected
                    ? `${branch.name.replace("TOSS ", "")} ▾`
                    : "+ Cabang Lainnya ▾"}
                </button>
              </div>
            </div>

            {/* Ubin Kalender Horizontal ala Video 00:33–00:36 */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase text-border-warm">
                  Pilih Tanggal
                </span>
                {draft.dateLabel ? (
                  <span className="font-label text-label-sm text-accent-soft">
                    {draft.dateLabel}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-wrap items-stretch gap-2">
                {dayTiles.map((tile) => {
                  const isSelected = selectedDayKey === tile.key;
                  return (
                    <button
                      key={tile.key}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => pickDayTile(tile)}
                      className={`flex min-w-[66px] flex-1 flex-col items-center justify-center rounded-lg border px-2.5 py-2 text-center transition-colors ${
                        isSelected
                          ? "border-border-warm bg-surface-light text-accent-primary shadow-card"
                          : "border-accent-hover bg-accent-primary/65 text-surface-light hover:border-border-warm"
                      }`}
                    >
                      <span
                        className={`font-label text-[10px] uppercase ${
                          isSelected ? "text-secondary-hover" : "text-border-warm"
                        }`}
                      >
                        {tile.weekdayShort}
                      </span>
                      <span className="font-headline text-title-lg tabular-nums leading-tight">
                        {tile.dayNum}
                      </span>
                      <span className="font-label text-[10px] uppercase opacity-80">
                        {tile.monthShort}
                      </span>
                    </button>
                  );
                })}

                <label
                  htmlFor={`${uid}-date`}
                  className="flex min-w-[116px] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-accent-hover bg-accent-primary/45 px-3 py-2 text-center text-accent-soft hover:border-border-warm"
                >
                  <Calendar className="size-3.5 text-border-warm" aria-hidden />
                  <span className="font-label text-[10px] uppercase text-border-warm">
                    Tanggal Lain
                  </span>
                  <input
                    id={`${uid}-date`}
                    type="date"
                    onChange={(e) => onDateInput(e.target.value)}
                    className="w-full bg-transparent text-center font-body text-xs text-surface-light focus:outline-none"
                  />
                </label>
              </div>
              {dateError ? (
                <span role="alert" className="font-label text-label-sm text-border-warm">
                  {dateError}
                </span>
              ) : null}
            </div>

            {/* Jam Kedatangan */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-border-warm">
                Jam Kedatangan (WIB)
              </span>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {TIME_SLOTS.map((t) => {
                  const isSelected = draft.timeSlot === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => update({ timeSlot: t })}
                      className={`rounded-lg border px-3 py-2.5 font-label text-label-md tabular-nums transition-colors ${
                        isSelected
                          ? "border-border-warm bg-secondary text-surface-light shadow-card"
                          : "border-accent-hover bg-accent-primary/65 text-surface-light hover:border-border-warm"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nama Pemesan, Jumlah Tamu & Area 3D */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
              <div className="flex flex-col gap-1.5 md:col-span-5">
                <label
                  htmlFor={`${uid}-name`}
                  className="font-label text-label-sm uppercase text-border-warm"
                >
                  Nama Pemesan
                </label>
                <input
                  id={`${uid}-name`}
                  type="text"
                  autoComplete="name"
                  maxLength={60}
                  value={draft.customerName}
                  onChange={(e) => update({ customerName: e.target.value })}
                  placeholder="Ketik nama kamu..."
                  className="w-full rounded-lg border border-accent-hover bg-accent-primary/70 px-3.5 py-2.5 font-body text-body-md text-surface-light placeholder:text-accent-soft/75 focus:border-border-warm"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-3">
                <span className="font-label text-label-sm uppercase text-border-warm">
                  Jumlah Tamu
                </span>
                <div className="flex items-center justify-between rounded-lg border border-accent-hover bg-accent-primary/70 px-2 py-1.5">
                  <button
                    type="button"
                    aria-label="Kurangi tamu"
                    onClick={() => update({ guests: draft.guests - 1 })}
                    className="inline-flex size-8 items-center justify-center rounded-lg bg-accent-active text-surface-light hover:bg-secondary"
                  >
                    <Minus className="size-3.5" aria-hidden />
                  </button>
                  <span
                    aria-live="polite"
                    className="font-label text-label-md tabular-nums text-surface-light"
                  >
                    {draft.guests} Org
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah tamu"
                    onClick={() => update({ guests: draft.guests + 1 })}
                    className="inline-flex size-8 items-center justify-center rounded-lg bg-accent-active text-surface-light hover:bg-secondary"
                  >
                    <Plus className="size-3.5" aria-hidden />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-4">
                <span className="font-label text-label-sm uppercase text-border-warm">
                  Meja (Denah 3D)
                </span>
                <button
                  type="button"
                  onClick={() => openModal({ kind: "seat" })}
                  className="truncate rounded-lg border border-border-warm/80 bg-accent-primary px-3.5 py-2.5 text-center font-label text-label-md text-surface-light transition-colors hover:bg-accent-hover"
                >
                  {seat
                    ? `${seat.zone.replace("Indoor Full AC / WFC", "Indoor AC")} • ${seat.tableCode}`
                    : "Pilih Meja 3D →"}
                </button>
              </div>
            </div>

            {/* Status Pre-Order Tersambung */}
            <div
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border-warm/60 bg-secondary-soft px-4 py-3 text-text-warm-dark"
            >
              <div className="flex items-center gap-2">
                <ReceiptText className="size-5 shrink-0 text-secondary-hover" aria-hidden />
                <span className="font-label text-label-md">
                  {count > 0
                    ? `Pre-order tersambung: Rp ${formatRupiahShort(total)} • ${lineCount} menu`
                    : "Pre-order opsional (bisa pesan menu di tempat)"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => openModal({ kind: "summary" })}
                className="font-label text-label-sm text-accent-primary underline underline-offset-2"
              >
                Pratinjau Pesan WA
              </button>
            </div>

            {showIssues && issues.length > 0 ? (
              <p
                role="alert"
                className="rounded-lg border border-border-warm bg-secondary px-4 py-2.5 font-label text-label-md text-surface-light"
              >
                Mohon lengkapi dulu: {issues.join(", ")}.
              </p>
            ) : null}

            {/* Tombol Aksi Utama (8px radius) */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="submit"
                className="w-full rounded-lg bg-surface-light px-6 py-3.5 font-label text-label-lg text-accent-primary shadow-card transition-colors hover:bg-secondary-soft"
              >
                KIRIM PESANAN VIA WHATSAPP
              </button>
              <button
                type="button"
                onClick={() => openModal({ kind: "seat" })}
                className="w-full rounded-lg border-[1.5px] border-border-warm px-6 py-3.5 font-label text-label-lg text-surface-light transition-colors hover:bg-accent-primary"
              >
                PILIH MEJA DI DENAH 3D →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
