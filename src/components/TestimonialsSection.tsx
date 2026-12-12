"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import StarIcon from "@mui/icons-material/Star";
import { CLINIC_INFO, TESTIMONIALS } from "@/data/clinicData";
import styles from "./TestimonialsSection.module.css";

function GoogleEmblem({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.04 21.17 7.19 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.03 14.04A7.19 7.19 0 0 1 4.65 12c0-.71.13-1.4.38-2.04V6.82H1.03A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.03 5.18l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.04 2.83 1.03 6.82l4 3.14C6.01 6.94 8.76 4.75 12 4.75Z"
      />
    </svg>
  );
}

function getFirstLetter(name: string): string {
  return name.trim().charAt(0).toUpperCase() || "P";
}

export default function TestimonialsSection() {
  const total = TESTIMONIALS.length;
  const [slidesToShow, setSlidesToShow] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const pointerStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const maxIndex = Math.max(0, total - slidesToShow);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;

    if (Math.abs(deltaX) >= 40) {
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const handlePointerCancel = () => {
    pointerStartXRef.current = null;
  };

  const translatePercent = currentIndex * (100 / slidesToShow);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className={styles.section}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.googleChip}>
            <GoogleEmblem size={15} />
            <span>Patient Reviews</span>
          </span>
          <div className={styles.headingRow}>
            <span className={styles.headingLineLeft} aria-hidden="true" />
            <h2 id="testimonials-heading" className={styles.heading}>
              TESTIMONIALS
            </h2>
            <span className={styles.headingLineRight} aria-hidden="true" />
          </div>
          <p className={styles.subtitle}>
            Genuine Google Reviews from Our Satisfied Patients
          </p>
        </header>

        <div className={styles.carouselShell}>
          <div
            className={styles.viewport}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <div
              className={styles.track}
              style={
                {
                  "--slides-to-show": slidesToShow,
                  transform: `translateX(-${translatePercent}%)`,
                } as React.CSSProperties
              }
            >
              {TESTIMONIALS.map((item) => (
                <div key={item.id} className={styles.slide}>
                  <article className={styles.card}>
                    <div>
                      <div className={styles.cardTop}>
                        <div className={styles.starsRow} aria-hidden="true">
                          {[0, 1, 2, 3, 4].map((star) => (
                            <StarIcon key={star} sx={{ fontSize: 17 }} />
                          ))}
                        </div>
                        <span className={styles.quoteBadge} aria-hidden="true">
                          <FormatQuoteIcon sx={{ fontSize: 19 }} />
                        </span>
                      </div>

                      <p
                        className={styles.quoteText}
                        style={{ marginTop: 12 }}
                      >
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <footer className={styles.reviewerFooter}>
                      <div className={styles.avatarWrap} aria-hidden="true">
                        <span className={styles.avatarFallback}>
                          {getFirstLetter(item.name)}
                        </span>
                      </div>

                      <div className={styles.reviewerMeta}>
                        <h3 className={styles.reviewerName}>{item.name}</h3>
                        <a
                          href={CLINIC_INFO.googleReviewsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.googleLabel}
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Read Google Reviews for ${CLINIC_INFO.brandName} (opens in new tab)`}
                        >
                          <GoogleEmblem size={13} />
                          <span>Google Review</span>
                        </a>
                      </div>
                    </footer>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonials"
              className={styles.arrowBtn}
            >
              <ArrowBackIcon sx={{ fontSize: 19 }} />
            </button>

            <div className={styles.dots} role="tablist" aria-label="Testimonial slides">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex === idx}
                  aria-label={`Show reviews starting at ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`${styles.dot} ${
                    currentIndex === idx ? styles.dotActive : ""
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonials"
              className={styles.arrowBtn}
            >
              <ArrowForwardIcon sx={{ fontSize: 19 }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
