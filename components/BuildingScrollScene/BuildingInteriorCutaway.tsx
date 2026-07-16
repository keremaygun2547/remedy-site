"use client";

import Image from "next/image";
import { motion, type MotionValue } from "motion/react";

type Props = {
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
};

// Faz 2 sonu — Kapılardan girildikten sonra görünen boş iç mekan.
export default function BuildingInteriorCutaway({ opacity, scale }: Props) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ opacity }}
    >
      <motion.div className="relative h-full w-full" style={{ scale }}>
        <Image
          src="/assets/building-interior-empty.png"
          alt="Bina iç mekan (boş)"
          fill
          sizes="100vw"
          className="object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
