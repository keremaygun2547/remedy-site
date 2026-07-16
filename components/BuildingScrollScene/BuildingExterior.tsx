"use client";

import Image from "next/image";
import { motion, type MotionValue } from "motion/react";
import DoorLeaf from "./DoorLeaf";

// building-exterior.png en-boy oranı (2816x1536)
const EXT_ASPECT = 2816 / 1536;

type Props = {
  /** Dış cephe zoom (içeri girme hissi) */
  scale: MotionValue<number>;
  /** Sol/sağ kapı kanadı rotateY dereceleri */
  leftRotate: MotionValue<number>;
  rightRotate: MotionValue<number>;
};

// Faz 1-2 — Bina dış cephe + boşluğa piksel hizalı iki kapı kanadı.
// Kutu, görselle birebir aynı en-boy oranına sahip olduğundan kapılar
// yüzdeyle ölçeklenirken hizalı kalır. Kapı merkezine göre scale + perspektif.
export default function BuildingExterior({ scale, leftRotate, rightRotate }: Props) {
  return (
    <motion.div
      className="relative"
      style={{
        width: `min(100vw, calc(100vh * ${EXT_ASPECT}))`,
        aspectRatio: `${EXT_ASPECT}`,
        scale,
        transformOrigin: "50% 86.7%",
        perspective: 1600,
        perspectiveOrigin: "50% 86%",
      }}
    >
      <Image
        src="/assets/building-exterior.png"
        alt="Remedy Grup binası dış cephe"
        fill
        priority
        sizes="100vw"
        className="object-contain"
      />

      <DoorLeaf side="left" rotate={leftRotate} src="/assets/door-left.png" alt="Sol kapı kanadı" />
      <DoorLeaf side="right" rotate={rightRotate} src="/assets/door-right.png" alt="Sağ kapı kanadı" />
    </motion.div>
  );
}
