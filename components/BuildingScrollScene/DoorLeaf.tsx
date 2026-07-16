"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { motion, type MotionValue } from "motion/react";

/**
 * Bina kapı boşluğu — building-exterior.png (2816x1536) içindeki turuncu çerçeveli
 * kapı deliğinin görsele göre yüzdesi. (Piksel ölçümüyle bulundu.)
 */
export const DOOR_OPENING = { left: 46.09, top: 79.69, width: 7.81, height: 14.06 };

/**
 * Kapı yaprağı görselindeki (door-left/right.png) içerik kutusu — orange frame'li
 * yaprağın görsel içindeki konumu (fraksiyon). İki yaprakta da aynı.
 */
const CONTENT = { left: 0.3746, top: 0.0579, width: 0.2507, height: 0.8841 };

type Props = {
  side: "left" | "right";
  /** rotateY (derece) — scroll'a bağlı MotionValue */
  rotate: MotionValue<number>;
  src: string;
  alt: string;
};

export default function DoorLeaf({ side, rotate, src, alt }: Props) {
  const halfW = DOOR_OPENING.width / 2;

  // Yaprak sarmalayıcı: kapı boşluğunun ilgili yarısı. Menteşe = dış kenar.
  const wrapper: CSSProperties = {
    top: `${DOOR_OPENING.top}%`,
    height: `${DOOR_OPENING.height}%`,
    width: `${halfW}%`,
    left: side === "left" ? `${DOOR_OPENING.left}%` : `${DOOR_OPENING.left + halfW}%`,
    transformOrigin: side === "left" ? "left center" : "right center",
    transformStyle: "preserve-3d",
  };

  // Tam görseli, içerik kutusu yarıya (sarmalayıcıya) tam oturacak şekilde konumla.
  // object-fill ile tam görsel bu kutuya gerilir → içerik alt-bölgesi sarmalayıcıyı doldurur.
  const img: CSSProperties = {
    width: `${(100 / CONTENT.width).toFixed(3)}%`,
    height: `${(100 / CONTENT.height).toFixed(3)}%`,
    left: `${((-CONTENT.left / CONTENT.width) * 100).toFixed(3)}%`,
    top: `${((-CONTENT.top / CONTENT.height) * 100).toFixed(3)}%`,
  };

  return (
    <motion.div className="absolute" style={{ ...wrapper, rotateY: rotate }}>
      <div className="absolute" style={img}>
        <Image src={src} alt={alt} fill sizes="12vw" className="object-fill" />
      </div>
    </motion.div>
  );
}
