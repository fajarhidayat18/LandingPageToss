"use client";

import { Hand, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getHeroBestsellers } from "@/data/menu";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const HIGH_FIVE_LINES = [
  "Ketuk logo buat Tos dulu!",
  "Tos! ✨ Mejamu sedang disiapkan",
  "Mantap! Robak hangat siap saji",
  "Asik! Es serut & kopi lagi diracik",
  "Seru! Siap #TOSSupyourday bareng",
];

const STATUS_LINES = [
  "Memuat font & palet TOSS Cafe...",
  "Menyiapkan 91 menu autentik...",
  "Menata piring di atas meja kayu...",
  "Semua siap! Selamat datang di TOSS",
];

interface SparkParticle {
  id: number;
  angle: number;
  distance: number;
}

const SESSION_KEY = "toss_intro_seen_v1";

/**
 * Loading screen interaktif TOSS Cafe (00:00–00:01 referensi):
 * - Memantau kesiapan nyata: document.fonts.ready + document.readyState + preload foto Hero & Meja
 * - Interaksi mikro "Ketuk untuk Tos!" agar waktu tunggu terasa singkat & menyenangkan
 * - Otomatis dilewati pada kunjungan ulang dalam sesi yang sama atau prefers-reduced-motion
 */
export function IntroCurtain() {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);
  const [assetsReady, setAssetsReady] = useState(false);
  const [taps, setTaps] = useState(0);
  const [sparks, setSparks] = useState<SparkParticle[]>([]);
  const sparkSeq = useRef(0);
  const dismissedRef = useRef(false);

  const criticalUrls = useMemo(() => {
    const heroUrls = getHeroBestsellers().map((item) => item.imageUrl);
    return Array.from(
      new Set([
        STITCH_IMAGES.logo,
        STITCH_IMAGES.heroPlatter,
        STITCH_IMAGES.woodenTable,
        ...heroUrls,
      ]),
    );
  }, []);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Abaikan jika sessionStorage diblokir browser
    }
    setVisible(false);
  }, []);

  // Lewati cepat jika sudah tampil dalam sesi ini atau prefers-reduced-motion
  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(dismiss, 120);
      return () => window.clearTimeout(t);
    }
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        const t = window.setTimeout(dismiss, 0);
        return () => window.clearTimeout(t);
      }
    } catch {
      // Lanjutkan loading normal
    }
  }, [reduced, dismiss]);

  // Pantau kesiapan penuh: fonts + window load + seluruh gambar kritis Hero & Meja
  useEffect(() => {
    if (!visible || reduced) return;
    let cancelled = false;
    const totalTasks = criticalUrls.length + 2; // +fonts +document load
    let completed = 0;

    const tick = () => {
      if (cancelled) return;
      completed += 1;
      const pct = Math.min(100, Math.round((completed / totalTasks) * 100));
      setProgress((prev) => Math.max(prev, pct));
      if (completed >= totalTasks) {
        setAssetsReady(true);
      }
    };

    // 1. Kesiapan Font Web (Plus Jakarta Sans & Inter)
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(tick).catch(tick);
    } else {
      tick();
    }

    // 2. Kesiapan DOM & window load
    const onLoad = () => tick();
    if (typeof document !== "undefined" && document.readyState === "complete") {
      tick();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    // 3. Preload & decode seluruh gambar kritis di balik tirai
    criticalUrls.forEach((src) => {
      const img = new window.Image();
      const finish = () => tick();
      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(finish).catch(finish);
        } else {
          finish();
        }
      };
      img.onerror = finish;
      img.src = src;
    });

    // Pengaman maksimal 4.2 detik agar jaringan lambat tidak pernah macet
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        setProgress(100);
        setAssetsReady(true);
      }
    }, 4200);

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      window.clearTimeout(safetyTimer);
    };
  }, [visible, reduced, criticalUrls]);

  // Angkat tirai halus setelah seluruh elemen siap (lebih cepat jika user sudah "Tos!")
  useEffect(() => {
    if (!assetsReady || !visible) return;
    const holdMs = taps > 0 ? 280 : 620;
    const t = window.setTimeout(dismiss, holdMs);
    return () => window.clearTimeout(t);
  }, [assetsReady, visible, taps, dismiss]);

  const handleHighFive = () => {
    setTaps((n) => n + 1);
    const burst: SparkParticle[] = Array.from({ length: 6 }, (_, i) => ({
      id: ++sparkSeq.current,
      angle: i * 60 + ((sparkSeq.current * 17) % 30),
      distance: 58 + (i % 2) * 18,
    }));
    setSparks((prev) => [...prev.slice(-12), ...burst]);
  };

  const statusText =
    progress >= 96
      ? STATUS_LINES[3]
      : progress >= 66
        ? STATUS_LINES[2]
        : progress >= 35
          ? STATUS_LINES[1]
          : STATUS_LINES[0];

  const tosLine =
    HIGH_FIVE_LINES[Math.min(taps, HIGH_FIVE_LINES.length - 1)];

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Memuat halaman TOSS Cafe"
          initial={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0.18 } }
              : {
                  clipPath: "inset(0% 0% 100% 0%)",
                  opacity: 0.98,
                  transition: { duration: 0.56, ease: [0.16, 1, 0.3, 1] },
                }
          }
          className="fixed inset-0 z-[70] flex flex-col items-center justify-between overflow-hidden bg-accent-active px-6 py-10 text-surface-light"
        >
          {/* Latar cincin konsentris halus bernuansa Inca Gold */}
          <div
            aria-hidden
            className="toss-concentric-rings pointer-events-none absolute inset-0 opacity-60"
          />

          {/* Baris atas: Identitas & tombol lewati cepat */}
          <div className="relative z-10 flex w-full max-w-toss items-center justify-between">
            <span className="font-label text-label-sm uppercase tracking-widest text-border-warm md:text-label-md">
              TOSS CAFE • EST. 2015
            </span>
            <button
              type="button"
              onClick={dismiss}
              className="rounded-lg border border-accent-hover bg-accent-primary/60 px-3 py-1.5 font-label text-label-sm text-surface-light transition-colors hover:border-border-warm hover:bg-accent-primary"
            >
              Lewati →
            </button>
          </div>

          {/* Tengah: Logo TOSS Interaktif "Ketuk untuk Tos!" */}
          <div className="relative z-10 flex flex-col items-center gap-6 text-center">
            <div className="relative flex items-center justify-center">
              {/* Cincin denyut lembut mengikuti ketukan */}
              <motion.span
                aria-hidden
                key={`ring-${taps}`}
                initial={{ scale: 0.88, opacity: 0.65 }}
                animate={{ scale: 1.48, opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute size-28 rounded-full border-2 border-border-warm md:size-32"
              />

              {/* Percikan mikro hangat saat tombol Tos diketuk */}
              {sparks.map((s) => {
                const rad = (s.angle * Math.PI) / 180;
                return (
                  <motion.span
                    key={s.id}
                    aria-hidden
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{
                      x: Math.cos(rad) * s.distance,
                      y: Math.sin(rad) * s.distance,
                      scale: 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute size-2 rounded-full bg-border-warm"
                  />
                );
              })}

              <motion.button
                type="button"
                onClick={handleHighFive}
                whileHover={reduced ? undefined : { scale: 1.04 }}
                whileTap={reduced ? undefined : { scale: 0.92, rotate: -4 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Ketuk logo TOSS untuk tos sambil menunggu halaman siap"
                className="group relative flex size-28 cursor-pointer items-center justify-center rounded-full border-2 border-border-warm bg-secondary-soft p-2.5 shadow-modal focus-visible:outline-focus-ring md:size-32"
              >
                <Image
                  src={STITCH_IMAGES.logo}
                  alt="Logo Resmi TOSS Cafe"
                  width={108}
                  height={108}
                  priority
                  className="size-full rounded-full object-cover"
                />
                {taps > 0 ? (
                  <motion.span
                    key={`badge-${taps}`}
                    initial={{ scale: 0.6, y: 6 }}
                    animate={{ scale: 1, y: 0 }}
                    className="absolute -right-2 -top-2 inline-flex items-center gap-1 rounded-full border border-border-warm bg-secondary px-2.5 py-0.5 font-label text-label-sm tabular-nums text-surface-light shadow-card"
                  >
                    <Sparkles className="size-3" aria-hidden />
                    Tos ×{taps}
                  </motion.span>
                ) : null}
              </motion.button>
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-display text-headline-lg-mobile !text-surface-light md:text-headline-lg">
                #TOSSupyourday
              </p>
              <motion.p
                key={tosLine}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 rounded-full border border-border-warm/50 bg-accent-primary/80 px-4 py-1.5 font-label text-label-md text-border-warm"
              >
                <Hand className="size-4 shrink-0" aria-hidden />
                <span>{tosLine}</span>
              </motion.p>
            </div>
          </div>

          {/* Bawah: Progress bar kesiapan aset nyata */}
          <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-2.5">
            <div className="flex w-full items-center justify-between font-label text-label-sm uppercase text-accent-soft">
              <span>{statusText}</span>
              <span className="tabular-nums text-border-warm">{progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-accent-primary">
              <motion.div
                className="h-full rounded-full bg-border-warm"
                initial={{ width: "12%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
