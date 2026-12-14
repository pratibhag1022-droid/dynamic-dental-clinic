"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DOCTORS } from "@/data/clinicData";

interface DoctorProfileLink {
  id: "practo" | "docindia" | "drlogy" | "eka-care" | "clinicspots";
  name: string;
  href: string;
  iconUrl: string;
}

const DOCTOR_PROFILE_LINKS: Record<string, DoctorProfileLink[]> = {
  "dr-anuj-mishra": [
    {
      id: "practo",
      name: "Practo",
      href: "https://www.practo.com/thane/doctor/anuj-mishra-dentist",
      iconUrl: "https://www.google.com/s2/favicons?domain=practo.com&sz=64",
    },
    {
      id: "docindia",
      name: "DocIndia",
      href: "https://www.docindia.org/doctors/thane/dr-anuj-mishra-dentist",
      iconUrl: "https://www.google.com/s2/favicons?domain=docindia.org&sz=64",
    },
    {
      id: "drlogy",
      name: "Drlogy",
      href: "https://www.drlogy.com/thane/doctor/dr-anuj-mishra",
      iconUrl: "https://www.google.com/s2/favicons?domain=drlogy.com&sz=64",
    },
    {
      id: "eka-care",
      name: "Eka Care",
      href: "https://www.eka.care/doctor/anuj-1745390286",
      iconUrl: "https://www.google.com/s2/favicons?domain=eka.care&sz=64",
    },
  ],
  "dr-shweta-mishra": [
    {
      id: "practo",
      name: "Practo",
      href: "https://www.practo.com/navi-mumbai/doctor/dr-shweta-mishra-1-dentist",
      iconUrl: "https://www.google.com/s2/favicons?domain=practo.com&sz=64",
    },
    {
      id: "clinicspots",
      name: "ClinicSpots",
      href: "https://www.clinicspots.com/doctor/dr-shweta-mishra",
      iconUrl: "https://www.google.com/s2/favicons?domain=clinicspots.com&sz=64",
    },
    {
      id: "eka-care",
      name: "Eka Care",
      href: "https://www.eka.care/doctor/dr.-shweta-1745303392",
      iconUrl: "https://www.google.com/s2/favicons?domain=eka.care&sz=64",
    },
  ],
};

function DoctorProfileFallbackMark({ id }: { id: DoctorProfileLink["id"] }) {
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
  if (id === "clinicspots") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M12 3.5a6.5 6.5 0 0 0-6.5 6.5c0 4.6 6.5 10.5 6.5 10.5s6.5-5.9 6.5-10.5A6.5 6.5 0 0 0 12 3.5Z"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 7.5v5M9.5 10h5"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8.2"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.8"
      />
      <path
        d="M7.5 12h2.4l1.3-2.6 1.8 5.2 1.3-2.6h2.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DoctorsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [fallbackIcons, setFallbackIcons] = useState<Record<string, boolean>>(
    {}
  );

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
      id="Doctors"
      aria-labelledby="specialists-heading"
      className="w-full overflow-hidden bg-[#ebf4fe] px-4 py-12 sm:px-5 sm:py-16 md:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Editorial Section Header */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-9 max-w-2xl text-center sm:mb-12 lg:mb-16"
        >
          <span className="mb-3 inline-flex items-center rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#38bdf8]">
            MEET YOUR DENTISTS
          </span>

          <h2
            id="specialists-heading"
            className="m-0 text-2xl font-bold tracking-tight text-[#071e38] sm:text-3xl md:text-4xl"
          >
            Experienced Dentists. Personalised Dental Care.
          </h2>

          <p className="mt-3 mb-0 text-[15px] leading-relaxed text-[#0b2d52] sm:text-base">
            Led by our founders with over 23 years of combined clinical
            experience, Dynamic Dental Care brings together restorative,
            cosmetic, implant and general dentistry to address your individual
            dental needs.
          </p>
        </motion.header>

        {/* Editorial Split-Row Stack */}
        <div className="flex flex-col gap-8 sm:gap-10 lg:gap-12">
          {DOCTORS.map((doctor, index) => (
            <motion.article
              key={doctor.id}
              aria-label={`${doctor.name}, ${doctor.role}`}
              initial={prefersReducedMotion ? false : { opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="premium-dark-box group flex flex-col gap-0 rounded-3xl p-5 sm:p-6 md:grid md:grid-cols-12 md:items-center md:gap-10 md:p-8 lg:gap-12 lg:p-10"
            >
              {/* Left Column: Clean Tall Rounded-Rectangle Portrait */}
              <div className="order-2 mb-5 md:order-none md:col-span-5 md:mb-0 lg:col-span-4">
                <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[330px] md:max-w-none">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl border border-solid border-[#38bdf8]/35 bg-[#071e38] shadow-[0_14px_34px_rgba(7,30,56,0.35)]">
                    <img
                      src={doctor.image}
                      alt={doctor.alt}
                      className="block h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {(DOCTOR_PROFILE_LINKS[doctor.id]?.length ?? 0) > 0 && (
                    <div
                      aria-label={`${doctor.name} external clinic profiles`}
                      className="mt-4 flex flex-row items-center justify-center gap-3.5 md:absolute md:top-1/2 md:-right-5 md:z-10 md:mt-0 md:-translate-y-1/2 md:flex-col md:gap-3"
                    >
                      {DOCTOR_PROFILE_LINKS[doctor.id].map((profile) => (
                        <a
                          key={profile.id}
                          href={profile.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={profile.name}
                          aria-label={`${doctor.name} on ${profile.name} (opens in new tab)`}
                          className="group/icon relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-solid border-[#38bdf8]/35 bg-[#071e38]/75 text-[#38bdf8] no-underline shadow-[0_8px_20px_rgba(4,18,36,0.35)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#38bdf8] hover:bg-[#0f3966]/95 hover:shadow-[0_10px_24px_rgba(56,189,248,0.28)] focus-visible:scale-105 focus-visible:border-[#38bdf8] focus-visible:outline-none md:hover:translate-x-0.5"
                        >
                          {fallbackIcons[profile.id] ? (
                            <DoctorProfileFallbackMark id={profile.id} />
                          ) : (
                            <img
                              src={profile.iconUrl}
                              alt=""
                              width={22}
                              height={22}
                              className="block h-[22px] w-[22px] rounded-md object-contain"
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

                          <span
                            role="tooltip"
                            className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-solid border-[#38bdf8]/45 bg-[#071e38] px-2.5 py-1 text-[11.5px] font-semibold leading-tight text-white opacity-0 shadow-[0_8px_20px_rgba(4,18,36,0.45)] transition-all duration-200 group-hover/icon:translate-y-0 group-hover/icon:opacity-100 group-focus-visible/icon:translate-y-0 group-focus-visible/icon:opacity-100 md:top-1/2 md:right-[calc(100%+10px)] md:bottom-auto md:left-auto md:translate-x-1 md:-translate-y-1/2 md:group-hover/icon:translate-x-0 md:group-focus-visible/icon:translate-x-0"
                          >
                            {profile.name}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Left-Aligned Editorial Typography, Metadata, Specialties & CTA */}
              <div className="contents text-left md:col-span-7 md:flex md:h-full md:flex-col md:justify-center lg:col-span-8">
                {/* Inline Editorial Metadata Row */}
                <div className="order-4 flex flex-wrap items-center justify-center gap-2.5 md:order-none md:justify-start">
                  <span className="inline-flex items-center rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-3 py-1 text-xs font-semibold text-[#38bdf8]">
                    {doctor.founderBadge}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-solid border-[#38bdf8]/40 bg-[#0f3966] px-3 py-1 text-xs font-bold text-white">
                    {doctor.experienceBadge}
                  </span>
                </div>

                {/* Role Eyebrow */}
                <p className="order-3 mt-0 mb-2.5 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#38bdf8] md:order-none md:mt-4 md:mb-0 md:text-left">
                  {doctor.role}
                </p>

                {/* Doctor Name */}
                <h3 className="order-1 mt-0 mb-4 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:order-none md:mt-1.5 md:mb-0 md:text-left">
                  {doctor.name}
                </h3>

                {/* Concise Bio */}
                <p className="order-5 mt-4 mb-0 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-[15.5px] md:order-none md:mt-3.5">
                  {doctor.shortBio}
                </p>
                <p className="order-6 mt-3 mb-0 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-[15.5px] md:order-none">
                  {doctor.secondaryBio}
                </p>

                {/* Specialty Tags */}
                <div className="order-7 mt-5 flex flex-wrap gap-2 md:order-none">
                  {doctor.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="inline-flex items-center rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-3.5 py-1 text-xs font-medium text-white transition-colors duration-200 hover:border-[#38bdf8]"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                {/* Cleanly Aligned Direct Consultation Link */}
                <div className="order-8 mt-6 border-0 border-t border-solid border-[#38bdf8]/20 pt-5 sm:mt-7 sm:pt-6 md:order-none">
                  <a
                    href="#contactform"
                    onClick={handleBookClick}
                    className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-full bg-[#0ea5e9] px-5 py-3 text-center text-sm font-bold leading-snug text-[#071e38] no-underline shadow-[0_10px_24px_rgba(7,30,56,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38bdf8] hover:text-[#071e38] sm:w-auto sm:px-6"
                  >
                    <span>{doctor.ctaLabel}</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
