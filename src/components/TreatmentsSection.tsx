"use client";

import React from "react";
import { motion } from "framer-motion";
import { TREATMENTS } from "@/data/clinicData";

export default function TreatmentsSection() {
  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="w-full bg-[#d6e9fc] px-4 py-12 sm:px-5 md:px-6 md:py-16"
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Centered Header */}
        <header className="mb-8 text-center sm:mb-10">
          <span className="mb-3 inline-flex items-center rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
            OUR TREATMENTS
          </span>
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#0ea5e9]"
          />
          <h2
            id="treatments-heading"
            className="m-0 text-2xl font-bold tracking-tight text-[#071e38] sm:text-3xl"
          >
            SMILE SOLUTIONS HUB
          </h2>
        </header>

        {/* Compact Responsive 4x2 Showcase Grid */}
        <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {TREATMENTS.map((item, index) => {
            const indexLabel = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 4) * 0.08,
                  ease: "easeOut",
                }}
                className="premium-dark-box group flex cursor-pointer flex-col overflow-hidden rounded-2xl"
              >
                {/* Rounded Top Landscape Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl border-0 border-b border-solid border-[#38bdf8]/20 bg-[#071e38]">
                  <img
                    src={item.cover}
                    alt={item.title}
                    draggable={false}
                    className="block h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Index Badge (01 - 08) */}
                  <span className="absolute top-3 left-3 rounded-full border border-solid border-[#38bdf8]/35 bg-[#071e38] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#38bdf8] shadow-sm tabular-nums">
                    {indexLabel}
                  </span>
                </div>

                {/* Dark-Navy Card Footer */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="m-0 text-sm font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#38bdf8] lg:text-[15px]">
                    {item.title}
                  </h3>
                  <div
                    aria-hidden="true"
                    className="mt-2.5 h-[2px] w-7 rounded-full bg-[#0ea5e9] transition-all duration-300 ease-out group-hover:w-14 group-hover:bg-[#38bdf8]"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
