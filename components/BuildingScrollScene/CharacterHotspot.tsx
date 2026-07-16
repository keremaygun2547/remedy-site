"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export type CharacterHotspotProps = {
  /** public/assets içindeki görsel yolu */
  src: string;
  /** Erişilebilirlik için görsel açıklaması */
  alt: string;
  /** Hizmet adı (tooltip başlığı) */
  title: string;
  /** Kısa hizmet açıklaması (tooltip gövdesi) */
  description: string;
  /**
   * Absolute konumlandırma + boyut Tailwind sınıfları.
   * Örn: "left-[10%] bottom-[3%] w-[13%]"
   * (Konum/boyut ince ayarı sonra birlikte yapılacak.)
   */
  className?: string;
  /** Tooltip'in karaktere göre çıkış yönü */
  tooltip?: "top" | "bottom";
};

export default function CharacterHotspot({
  src,
  alt,
  title,
  description,
  className = "",
  tooltip = "top",
}: CharacterHotspotProps) {
  const [active, setActive] = useState(false);

  return (
    <div
      className={`group absolute cursor-pointer select-none ${className}`}
      style={{ aspectRatio: "896 / 1200" }}
      role="button"
      tabIndex={0}
      aria-label={`${title} hizmeti hakkında bilgi`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onClick={() => setActive((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActive((v) => !v);
        }
      }}
    >
      {/* Karakter görseli + glow */}
      <motion.div
        className="relative h-full w-full"
        animate={{ scale: active ? 1.06 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        style={{
          filter: active
            ? "drop-shadow(0 0 14px rgba(249,115,22,0.9)) drop-shadow(0 0 30px rgba(249,115,22,0.55))"
            : "drop-shadow(0 0 0 rgba(249,115,22,0))",
          transition: "filter 0.3s ease",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 40vw, 20vw"
          className="pointer-events-none object-contain"
        />
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: tooltip === "top" ? 8 : -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: tooltip === "top" ? 8 : -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute left-1/2 z-20 w-max max-w-[240px] -translate-x-1/2 ${
              tooltip === "top" ? "bottom-full mb-3" : "top-full mt-3"
            }`}
          >
            <div className="rounded-card bg-primary-dark px-4 py-3 shadow-card">
              <p className="font-heading text-base font-semibold text-secondary">
                {title}
              </p>
              <p className="mt-1 text-sm leading-snug text-white/85">
                {description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
