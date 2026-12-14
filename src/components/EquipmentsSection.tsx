"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { EQUIPMENTS } from "@/data/clinicData";

export default function EquipmentsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const activeItem = EQUIPMENTS[activeIndex];

  const handleMobileToggle = (index: number) => {
    setMobileOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="equipments"
      aria-labelledby="equipments-heading"
      className="bg-[#ebf4fe] py-12 px-5 md:py-16 md:px-6"
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Section Header */}
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
            Advanced Dental Technology
          </span>
          <h2
            id="equipments-heading"
            className="m-0 text-3xl font-bold tracking-tight text-[#071e38] md:text-4xl"
          >
            Equipments
          </h2>
          <p className="mt-3 mb-0 text-base leading-relaxed text-[#0b2d52]">
            Modern diagnostic and precision tools at our Thane West clinic for
            accurate, comfortable, and minimally invasive care.
          </p>
        </header>

        {/* Desktop: 12-Column Interactive Split-Screen Showcase */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Numbered Interactive Rows (01 - 04) */}
          <div
            className="lg:col-span-5 flex flex-col gap-3.5"
            role="tablist"
            aria-label="Clinic equipment showcase"
          >
            {EQUIPMENTS.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`premium-dark-box group relative flex w-full cursor-pointer items-start gap-4 rounded-2xl px-5 py-5 text-left ${
                    isActive
                      ? "!border-[#38bdf8] bg-gradient-to-br from-[#0f3966] to-[#071e38]"
                      : ""
                  }`}
                >
                  {/* Left #0ea5e9 Active Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#0ea5e9] opacity-100"
                        : "bg-transparent opacity-0"
                    }`}
                  />

                  {/* Index Number Badge 01 - 04 */}
                  <span className="mt-0.5 inline-flex h-7 min-w-[34px] shrink-0 items-center justify-center rounded-full bg-[#0ea5e9] px-2.5 text-xs font-bold tracking-wider text-[#071e38] tabular-nums">
                    {item.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`m-0 text-lg font-bold transition-colors duration-300 ${
                        isActive
                          ? "text-[#38bdf8]"
                          : "text-white group-hover:text-[#38bdf8]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1 mb-0 line-clamp-2 text-sm leading-relaxed text-white/80">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Showcase Stage Card */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="premium-dark-box premium-dark-box-static rounded-3xl p-6">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0.35, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                  <div
                    className={`relative h-[340px] w-full overflow-hidden rounded-2xl border border-solid border-[#1b528c] bg-[#071e38] ${
                      activeItem.containImage ? "p-6" : ""
                    }`}
                  >
                    <img
                      src={activeItem.image}
                      alt={activeItem.alt}
                      className={`block h-full w-full ${
                        activeItem.containImage
                          ? "object-contain"
                          : "object-cover"
                      }`}
                    />
                  </div>

                  <div className="mt-6 flex flex-col gap-3 px-1">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-7 items-center rounded-full bg-[#0ea5e9] px-3 text-xs font-bold tracking-wider text-[#071e38] tabular-nums">
                        {activeItem.number}
                      </span>
                      <h3 className="m-0 text-2xl font-bold text-white">
                        {activeItem.title}
                      </h3>
                    </div>

                    <p className="m-0 text-base leading-relaxed text-white/80">
                      {activeItem.description}
                    </p>

                    <div className="mt-1 flex flex-wrap gap-2.5">
                      {activeItem.features.map((pill) => (
                        <span
                          key={pill}
                          className="inline-flex items-center gap-1.5 rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-3.5 py-1.5 text-xs font-semibold text-white"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]"
                          />
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Interactive Accordion */}
        <div className="flex flex-col gap-3.5 lg:hidden">
          {EQUIPMENTS.map((item, index) => {
            const isOpen = mobileOpenIndex === index;

            return (
              <div
                key={item.id}
                className={`premium-dark-box premium-dark-box-static relative overflow-hidden rounded-2xl ${
                  isOpen ? "!border-[#38bdf8]" : ""
                }`}
              >
                {/* Left #0ea5e9 Indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-300 ${
                    isOpen ? "bg-[#0ea5e9] opacity-100" : "opacity-0"
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleMobileToggle(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 border-0 bg-transparent px-4 py-4 text-left sm:px-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-6 min-w-[30px] shrink-0 items-center justify-center rounded-full bg-[#0ea5e9] px-2 text-xs font-bold tracking-wider text-[#071e38] tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-sm font-bold text-white sm:text-base">
                      {item.title}
                    </span>
                  </div>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 22 }}
                    className={`text-[#38bdf8] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="accordion-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1">
                        <div
                          className={`h-56 w-full overflow-hidden rounded-2xl border border-solid border-[#1b528c] bg-[#071e38] ${
                            item.containImage ? "p-4" : ""
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.alt}
                            className={`block h-full w-full ${
                              item.containImage
                                ? "object-contain"
                                : "object-cover"
                            }`}
                          />
                        </div>

                        <p className="mt-4 mb-3 text-sm leading-relaxed text-white/80">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {item.features.map((pill) => (
                            <span
                              key={pill}
                              className="inline-flex items-center gap-1.5 rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-3 py-1 text-xs font-semibold text-white"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]"
                              />
                              {pill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
