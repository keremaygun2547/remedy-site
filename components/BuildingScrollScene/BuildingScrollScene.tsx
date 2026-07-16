"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import BuildingExterior from "./BuildingExterior";
import BuildingInteriorCutaway from "./BuildingInteriorCutaway";

/**
 * Scroll-driven bina sahnesi — kapıdan içeri giriş.
 *
 *   0.00–0.30  Kapılar kapalı, dış cephe sabit ("Aşağı Kaydır")
 *   0.30–0.50  Çift kapı menteşelerinden dışa doğru açılır (gerçek rotateY hareketi)
 *   0.50–0.92  Dış cephe kapı boşluğuna doğru büyür (içeri girme / kamera dalışı)
 *   0.74–1.00  Boş iç mekan görünür, dış cephe kaybolur
 *
 * (Faz 3 "dışarı çıkış" ve karakterler bu adımın kapsamı dışında.)
 */
export default function BuildingScrollScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Kapı açılması (menteşe: dış kenar)
  const leftRotate = useTransform(scrollYProgress, [0.3, 0.5], [0, -100]);
  const rightRotate = useTransform(scrollYProgress, [0.3, 0.5], [0, 100]);

  // Dış cephe kapı boşluğuna dalış + sonunda kaybolma
  const extScale = useTransform(scrollYProgress, [0.5, 0.75, 1], [1, 1.9, 2.6]);
  const extOpacity = useTransform(scrollYProgress, [0.78, 1], [1, 0]);

  // İç mekan ortaya çıkışı
  const intOpacity = useTransform(scrollYProgress, [0.72, 1], [0, 1]);
  const intScale = useTransform(scrollYProgress, [0.72, 1], [1.25, 1]);

  // "Aşağı Kaydır" ipucu
  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const w = window as unknown as { __dbg?: Record<string, number> };
    w.__dbg = { ...(w.__dbg || {}), prog: v };
  });
  useMotionValueEvent(extOpacity, "change", (v) => {
    const w = window as unknown as { __dbg?: Record<string, number> };
    w.__dbg = { ...(w.__dbg || {}), extOp: v };
  });
  useMotionValueEvent(intOpacity, "change", (v) => {
    const w = window as unknown as { __dbg?: Record<string, number> };
    w.__dbg = { ...(w.__dbg || {}), intOp: v };
  });

  return (
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-surface-container-low">
        {/* İç mekan (arka planda; dış cephe kaybolunca görünür) */}
        <BuildingInteriorCutaway opacity={intOpacity} scale={intScale} />

        {/* Dış cephe + kapılar (önde) */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: extOpacity }}
        >
          <BuildingExterior
            scale={extScale}
            leftRotate={leftRotate}
            rightRotate={rightRotate}
          />
        </motion.div>

        {/* Aşağı Kaydır ipucu */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
        >
          <p className="font-heading text-sm font-medium uppercase tracking-widest text-on-surface-variant">
            Aşağı Kaydır
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="mt-2 text-xl text-secondary"
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
