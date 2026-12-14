"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { THANE_ABOUT } from "@/data/clinicData";
import styles from "./AboutSection.module.css";

interface ClinicProfileLink {
  id: "practo" | "docindia" | "drlogy" | "kivihealth";
  name: string;
  href: string;
  iconUrl: string;
}

const CLINIC_PROFILES: ClinicProfileLink[] = [
  {
    id: "practo",
    name: "Practo",
    href: "https://www.practo.com/thane/clinic/dynamic-dental-care-1-thane-west",
    iconUrl: "https://www.google.com/s2/favicons?domain=practo.com&sz=64",
  },
  {
    id: "docindia",
    name: "DocIndia",
    href: "https://www.docindia.org/clinics/mh/thane/dynamic-dental-care",
    iconUrl: "https://www.google.com/s2/favicons?domain=docindia.org&sz=64",
  },
  {
    id: "drlogy",
    name: "Drlogy",
    href: "https://www.drlogy.com/thane/clinic/dynamic-dental-care",
    iconUrl: "https://www.google.com/s2/favicons?domain=drlogy.com&sz=64",
  },
  {
    id: "kivihealth",
    name: "KiviHealth",
    href: "https://kivihealth.com/clinic/dynamic-dental-care",
    iconUrl: "https://www.google.com/s2/favicons?domain=kivihealth.com&sz=64",
  },
];

function ProfileFallbackMark({ id }: { id: ClinicProfileLink["id"] }) {
  if (id === "practo") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="5.5" cy="12" r="2.2" fill="#2CB7DF" />
        <path
          d="M10.5 7.5h3.3a3.5 3.5 0 0 1 0 7h-1.6v3.2h-1.7V7.5Zm1.7 1.6v3.8h1.5a1.9 1.9 0 0 0 0-3.8h-1.5Z"
          fill="#ffffff"
        />
        <circle cx="19" cy="12" r="2.2" fill="#2CB7DF" />
      </svg>
    );
  }
  if (id === "docindia") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M12 3.5 5 6.3v5.1c0 4.3 3 8.1 7 9.1 4-1 7-4.8 7-9.1V6.3L12 3.5Z"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="m9.2 12.1 2 2 3.8-4"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === "drlogy") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <rect
          x="4.5"
          y="4.5"
          width="15"
          height="15"
          rx="4"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.8"
        />
        <path
          d="M12 8.2v7.6M8.2 12h7.6"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M12 20s-6.5-4.1-6.5-9.1A3.7 3.7 0 0 1 12 8.5a3.7 3.7 0 0 1 6.5 2.4C18.5 15.9 12 20 12 20Z"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 12.2h1.6l1-2 1.4 3.6 1-1.6h1"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const rightContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const rightItemVariants = {
  hidden: { opacity: 1, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [fallbackIcons, setFallbackIcons] = useState<Record<string, boolean>>(
    {}
  );

  const totalSlides = THANE_ABOUT.images.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const badgeY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("contactform");
    if (target) {
      const headerOffset = 80;
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });

      setTimeout(() => {
        const nameInput = document.getElementById("appt-name");
        nameInput?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="aboutus"
      aria-labelledby="about-thane-heading"
      className={styles.section}
    >
      <div className={styles.container}>
        <div className={styles.masterBox}>
          <div className={styles.grid}>
          {/* Left Column: Boutique Arch Visual & Floating Location Badge */}
          <div className={styles.leftCol}>
            <motion.div
              className={styles.archWrapper}
              initial={{ scale: 0.98, opacity: 1 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className={styles.archFrame}>
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={THANE_ABOUT.images[activeSlide]}
                    src={THANE_ABOUT.images[activeSlide]}
                    alt={`Dynamic Dental Care Thane West clinic interior ${activeSlide + 1}`}
                    className={styles.archImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </AnimatePresence>

                <div className={styles.archVignette} aria-hidden="true" />

                <div
                  className={styles.galleryControls}
                  role="group"
                  aria-label="Clinic photo gallery controls"
                >
                  <button
                    type="button"
                    onClick={handlePrev}
                    className={styles.controlBtn}
                    aria-label="Previous clinic photo"
                  >
                    <ChevronLeftIcon sx={{ fontSize: 18 }} />
                  </button>
                  <span className={styles.controlCounter}>
                    {activeSlide + 1} / {totalSlides}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={styles.controlBtn}
                    aria-label="Next clinic photo"
                  >
                    <ChevronRightIcon sx={{ fontSize: 18 }} />
                  </button>
                </div>
              </div>

              {/* Floating Thane West Location Badge with Parallax */}
              <motion.div
                className={styles.floatingBadge}
                style={{ y: badgeY }}
              >
                <div className={styles.pinIconBox} aria-hidden="true">
                  <LocationOnIcon sx={{ fontSize: 22 }} />
                </div>
                <div>
                  <p className={styles.badgeTitle}>
                    {THANE_ABOUT.locationBadge.title}
                  </p>
                  <p className={styles.badgeSubtitle}>
                    {THANE_ABOUT.locationBadge.subtitle}
                  </p>
                </div>
              </motion.div>

              {/* External Clinic Profile Icons Only (No Panel or Text) */}
              <div
                aria-label="Clinic directory profiles"
                className={styles.profileIconsRail}
              >
                {CLINIC_PROFILES.map((profile) => (
                  <a
                    key={profile.id}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={profile.name}
                    aria-label={`${profile.name} profile (opens in new tab)`}
                    className={styles.profileIconLink}
                  >
                    {fallbackIcons[profile.id] ? (
                      <ProfileFallbackMark id={profile.id} />
                    ) : (
                      <img
                        src={profile.iconUrl}
                        alt=""
                        width={22}
                        height={22}
                        className={styles.profileLogoImg}
                        onLoad={(e) => {
                          if (e.currentTarget.naturalWidth <= 16) {
                            setFallbackIcons((prev) => ({
                              ...prev,
                              [profile.id]: true,
                            }));
                          }
                        }}
                        onError={() =>
                          setFallbackIcons((prev) => ({
                            ...prev,
                            [profile.id]: true,
                          }))
                        }
                      />
                    )}
                    <span className={styles.profileTooltip} role="tooltip">
                      {profile.name}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Story (display: contents on mobile/tablet so heading sits above image) */}
          <motion.div
            className={styles.rightCol}
            variants={rightContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.01 }}
          >
            <div className={styles.aboutHeaderGroup}>
              <motion.span variants={rightItemVariants} className={styles.eyebrow}>
                {THANE_ABOUT.eyebrow}
              </motion.span>

              <motion.h2
                id="about-thane-heading"
                variants={rightItemVariants}
                className={styles.headline}
              >
                {THANE_ABOUT.heading}
              </motion.h2>
            </div>

            <motion.p variants={rightItemVariants} className={styles.story}>
              {THANE_ABOUT.intro}
            </motion.p>

            <motion.p
              variants={rightItemVariants}
              className={`${styles.story} ${styles.storySecondary}`}
            >
              {THANE_ABOUT.introSecondary}
            </motion.p>

            <motion.ul
              variants={rightItemVariants}
              className={styles.highlightsList}
            >
              {THANE_ABOUT.highlights.map((point) => (
                <li key={point} className={styles.highlightItem}>
                  <CheckCircleOutlineIcon
                    className={styles.highlightIcon}
                    sx={{ fontSize: 18 }}
                  />
                  <h3 className={styles.highlightTitle}>{point}</h3>
                </li>
              ))}
            </motion.ul>

            <motion.p variants={rightItemVariants} className={styles.outro}>
              {THANE_ABOUT.outro}
            </motion.p>

            <motion.div variants={rightItemVariants} className={styles.ctaWrap}>
              <a
                href="#contactform"
                onClick={handleBookClick}
                className={styles.ctaBtn}
              >
                <span>{THANE_ABOUT.ctaLabel}</span>
                <ArrowForwardIcon sx={{ fontSize: 17 }} />
              </a>
            </motion.div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
