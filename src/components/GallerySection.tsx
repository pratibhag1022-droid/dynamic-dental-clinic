"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";
import { GALLERY_IMAGES } from "@/data/clinicData";

type ViewportTier = "mobile" | "tablet" | "desktop";

const STAGE_CONFIG: Record<
  ViewportTier,
  {
    offsets: number[];
    cardWidth: number;
    photoHeight: number;
    translateByDistance: Record<number, number>;
    scaleByDistance: Record<number, number>;
    rotateByDistance: Record<number, number>;
  }
> = {
  mobile: {
    offsets: [-1, 0, 1],
    cardWidth: 260,
    photoHeight: 330,
    translateByDistance: { 0: 0, 1: 108 },
    scaleByDistance: { 0: 1, 1: 0.84 },
    rotateByDistance: { 0: 0, 1: 8 },
  },
  tablet: {
    offsets: [-2, -1, 0, 1, 2],
    cardWidth: 310,
    photoHeight: 390,
    translateByDistance: { 0: 0, 1: 168, 2: 278 },
    scaleByDistance: { 0: 1, 1: 0.85, 2: 0.72 },
    rotateByDistance: { 0: 0, 1: 10, 2: 16 },
  },
  desktop: {
    offsets: [-2, -1, 0, 1, 2],
    cardWidth: 400,
    photoHeight: 460,
    translateByDistance: { 0: 0, 1: 265, 2: 455 },
    scaleByDistance: { 0: 1, 1: 0.85, 2: 0.72 },
    rotateByDistance: { 0: 0, 1: 10, 2: 16 },
  },
};

export default function GallerySection() {
  const total = GALLERY_IMAGES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [tier, setTier] = useState<ViewportTier>("desktop");
  const prefersReducedMotion = useReducedMotion();

  const pointerStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const lightboxStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const updateTier = () => {
      if (window.innerWidth < 640) {
        setTier("mobile");
      } else if (window.innerWidth < 1024) {
        setTier("tablet");
      } else {
        setTier("desktop");
      }
    };

    updateTier();
    window.addEventListener("resize", updateTier);
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  const activeItem = GALLERY_IMAGES[activeIndex];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToIndex = useCallback((targetIndex: number) => {
    setActiveIndex(targetIndex);
  }, []);

  const isPaused = isHovered || lightboxOpen;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, goNext, activeIndex]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;

    if (Math.abs(deltaX) >= 40) {
      didDragRef.current = true;
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const handleStagePointerCancel = () => {
    pointerStartXRef.current = null;
  };

  const handleLightboxPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    lightboxStartXRef.current = e.clientX;
  };

  const handleLightboxPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lightboxStartXRef.current === null) return;
    const deltaX = e.clientX - lightboxStartXRef.current;
    lightboxStartXRef.current = null;

    if (Math.abs(deltaX) >= 40) {
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");
  const cfg = STAGE_CONFIG[tier];

  return (
    <section
      id="gallery"
      aria-labelledby="smile-gallery-heading"
      className="relative w-full overflow-hidden bg-[#0F1E2E]"
    >
      {/* Subtle Ambient Gold Stage Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(212,175,55,0.14)_0%,rgba(15,30,46,0)_62%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-12">
          <span className="mb-3 inline-flex items-center rounded-full border border-solid border-[#D4AF37]/45 bg-[#D4AF37]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            SMILE GALLERY
          </span>
          <h2
            id="smile-gallery-heading"
            className="m-0 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Smile Gallery at Dynamic Dental Care
          </h2>
          <p className="mt-2.5 mb-0 text-[14.5px] leading-relaxed text-white/75 sm:text-base">
            Real moments, confident smiles, and gentle care inside our Thane
            West clinic.
          </p>
        </header>

        {/* Coverflow Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onPointerDown={handleStagePointerDown}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerCancel}
          style={{ perspective: 1200 }}
          className="relative mx-auto flex h-[350px] w-full max-w-[1120px] items-center justify-center touch-pan-y select-none sm:h-[440px] lg:h-[500px]"
        >
          {cfg.offsets.map((offset) => {
            const itemIndex = (activeIndex + offset + total) % total;
            const item = GALLERY_IMAGES[itemIndex];
            const distance = Math.abs(offset);
            const isCenter = offset === 0;
            const direction = offset < 0 ? -1 : 1;
            const translateX = direction * (cfg.translateByDistance[distance] ?? 0);
            const scale = cfg.scaleByDistance[distance] ?? 0.72;
            const rotateY =
              offset === 0
                ? 0
                : -direction * (cfg.rotateByDistance[distance] ?? 10);
            const zIndex = 40 - distance * 10;
            const photoNumber = String(itemIndex + 1).padStart(2, "0");

            return (
              <motion.div
                key={`coverflow-${item.src}`}
                initial={false}
                animate={{
                  x: translateX,
                  scale,
                  rotateY: prefersReducedMotion ? 0 : rotateY,
                  opacity: isCenter ? 1 : Math.max(0.45, 1 - distance * 0.24),
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.12 }
                    : {
                        type: "spring",
                        stiffness: 240,
                        damping: 26,
                        mass: 0.9,
                      }
                }
                style={{
                  zIndex,
                  width: cfg.cardWidth,
                  left: "50%",
                  marginLeft: -(cfg.cardWidth / 2),
                  transformStyle: "preserve-3d",
                }}
                className="absolute"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (didDragRef.current) {
                      didDragRef.current = false;
                      return;
                    }
                    if (isCenter) {
                      setLightboxOpen(true);
                    } else {
                      goToIndex(itemIndex);
                    }
                  }}
                  aria-label={
                    isCenter
                      ? `Open Photo #${photoNumber}: ${item.title} in full screen`
                      : `Select Photo #${photoNumber}: ${item.title}`
                  }
                  style={{ height: cfg.photoHeight }}
                  className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-solid bg-[#091522] p-0 text-left transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isCenter
                      ? "border-[#D4AF37] shadow-[0_24px_56px_rgba(0,0,0,0.55),0_0_28px_rgba(212,175,55,0.22)] ring-1 ring-[#D4AF37]/40"
                      : "border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.45)] hover:border-[#D4AF37]/50"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    draggable={false}
                    className={`pointer-events-none block h-full w-full select-none object-cover object-[50%_20%] transition-transform duration-700 ease-out ${
                      isCenter
                        ? "group-hover:scale-[1.04]"
                        : "brightness-[0.75] group-hover:brightness-90"
                    }`}
                  />

                  {/* High-Contrast Vignette Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1E2E]/95 via-[#0F1E2E]/25 to-[#0F1E2E]/35"
                  />

                  {/* Top Row: Photo #XX Badge + Expand Cue */}
                  <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-solid border-[#D4AF37]/55 bg-[#0F1E2E]/85 px-3 py-1 text-[11px] font-bold tracking-wider text-[#D4AF37] backdrop-blur-md">
                      Photo #{photoNumber}
                    </span>

                    {isCenter && (
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-solid border-[#D4AF37]/55 bg-[#0F1E2E]/85 text-[#D4AF37] shadow-md backdrop-blur-md transition-all duration-200 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0F1E2E]"
                      >
                        <OpenInFullIcon sx={{ fontSize: 16 }} />
                      </span>
                    )}
                  </div>

                  {/* Bottom Center Overlay: Title, Caption & CLICK TO VIEW */}
                  {isCenter && (
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
                        <div className="w-full min-w-0">
                          <h3 className="m-0 truncate text-sm font-bold text-white sm:text-lg">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 mb-0 truncate text-xs text-white/80 sm:mt-1 sm:text-[13px]">
                            {item.caption}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-full border border-solid border-[#D4AF37]/70 bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-[#D4AF37] uppercase backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#D4AF37] group-hover:text-[#0F1E2E] sm:py-1.5 sm:text-[10.5px]">
                          CLICK TO VIEW
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Indicator & Controls Below Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="mx-auto mt-6 max-w-xl text-center sm:mt-8"
        >
          <p className="m-0 text-xs font-medium tracking-wide text-white/75 sm:text-[13.5px]">
            Photo {activeIndex + 1} of {total} • Swipe or click arrows to explore
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous gallery photo"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-solid border-[#D4AF37]/45 bg-[#15283C] text-[#D4AF37] shadow-sm transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F1E2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ArrowBackIcon sx={{ fontSize: 18 }} />
            </button>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Gallery slide indicators"
            >
              {GALLERY_IMAGES.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={item.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View photo ${index + 1}: ${item.title}`}
                    onClick={() => goToIndex(index)}
                    className={`h-2.5 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#D4AF37]"
                        : "w-2.5 bg-white/25 hover:bg-[#D4AF37]/65"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next gallery photo"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-solid border-[#D4AF37] bg-[#D4AF37] text-[#0F1E2E] shadow-sm transition-all duration-200 hover:bg-[#e5c453] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1E2E]"
            >
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </button>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            onPointerDown={handleLightboxPointerDown}
            onPointerUp={handleLightboxPointerUp}
            className="fixed inset-0 z-[1400] flex items-center justify-center bg-[#0F1E2E]/95 p-4 backdrop-blur-md touch-pan-y"
            role="dialog"
            aria-modal="true"
            aria-label="Smile gallery full-screen viewer"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4"
            >
              <motion.img
                key={`lightbox-img-${activeItem.src}`}
                src={activeItem.src}
                alt={activeItem.alt}
                draggable={false}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="block h-auto max-h-[80vh] w-auto max-w-full rounded-2xl border-2 border-solid border-[#D4AF37]/60 bg-[#091522] object-contain shadow-2xl select-none"
              />

              <div className="mt-4 flex w-full max-w-3xl flex-col items-start justify-between gap-2.5 px-1 sm:flex-row sm:items-center sm:gap-4 sm:px-2">
                <div className="min-w-0 flex-1">
                  <motion.div
                    key={`lightbox-caption-${activeIndex}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.4, y: 4 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="m-0 text-sm font-bold text-[#D4AF37] sm:text-base">
                      Photo #{formattedCurrent} — {activeItem.title}
                    </p>
                    <p className="mt-0.5 mb-0 text-xs text-white/85 sm:text-sm">
                      {activeItem.caption}
                    </p>
                  </motion.div>
                </div>

                <span className="shrink-0 rounded-full border border-solid border-[#D4AF37]/45 bg-[#15283C] px-3 py-1 text-xs font-semibold tracking-wider text-[#D4AF37] tabular-nums">
                  {formattedCurrent} / {formattedTotal}
                </span>
              </div>
            </div>

            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
              className="fixed top-1/2 left-2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-solid border-[#D4AF37]/45 bg-[#15283C]/90 text-[#D4AF37] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F1E2E] sm:left-4 sm:h-11 sm:w-11 md:left-7"
            >
              <ArrowBackIcon sx={{ fontSize: 20 }} />
            </button>

            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photo"
              className="fixed top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-solid border-[#D4AF37]/45 bg-[#15283C]/90 text-[#D4AF37] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F1E2E] sm:right-4 sm:h-11 sm:w-11 md:right-7"
            >
              <ArrowForwardIcon sx={{ fontSize: 20 }} />
            </button>

            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(false);
              }}
              aria-label="Close photo viewer"
              className="fixed top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-solid border-[#D4AF37]/45 bg-[#15283C]/90 text-[#D4AF37] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F1E2E] sm:top-5 sm:right-5 sm:h-11 sm:w-11"
            >
              <CloseIcon sx={{ fontSize: 22 }} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
