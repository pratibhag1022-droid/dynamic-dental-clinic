"use client";

import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import EmailIcon from "@mui/icons-material/Email";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { CLINIC_INFO } from "@/data/clinicData";

export default function FooterSection() {
  return (
    <footer className="bg-[#071e38] px-5 pt-12 pb-36 text-white border-0 border-t border-solid border-[#1b528c] md:px-6 lg:pb-24">
      <div className="mx-auto max-w-[1140px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
          {/* Column 1: Branding, Short Description & Follow Us Social Links */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm"
            >
              <img
                src="/images/ddclogo1.png"
                alt="Dynamic Dental Care Thane West"
                width={150}
                height={68}
                className="block h-14 w-auto object-contain"
              />
            </a>

            <p className="mt-4 mb-0 max-w-md text-sm leading-relaxed text-white/80">
              {CLINIC_INFO.footerDescription}
            </p>

            {/* Follow Us Social Media Icons (Moved from Header) */}
            <div className="mt-6">
              <h4 className="m-0 mb-3 text-xs font-bold uppercase tracking-widest text-[#38bdf8]">
                Follow Us
              </h4>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={CLINIC_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Dynamic Dental Care on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-solid border-[#1b528c] bg-[#0b2d52] text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0ea5e9] hover:text-[#071e38]"
                >
                  <InstagramIcon sx={{ fontSize: 20 }} />
                </a>

                <a
                  href={CLINIC_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Dynamic Dental Care on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-solid border-[#1b528c] bg-[#0b2d52] text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0ea5e9] hover:text-[#071e38]"
                >
                  <FacebookIcon sx={{ fontSize: 20 }} />
                </a>

                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Dynamic Dental Care on WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-solid border-[#1b528c] bg-[#0b2d52] text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0ea5e9] hover:text-[#071e38]"
                >
                  <WhatsAppIcon sx={{ fontSize: 20 }} />
                </a>

                <a
                  href={CLINIC_INFO.social.justdial}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dynamic Dental Care on Justdial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-solid border-[#1b528c] bg-[#0b2d52] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0f3966]"
                >
                  <img
                    src="/images/jd.png"
                    alt="Justdial"
                    width={20}
                    height={20}
                    className="block rounded-sm"
                  />
                </a>

                <a
                  href={CLINIC_INFO.social.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dynamic Dental Care on Linktree"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-solid border-[#1b528c] bg-[#0b2d52] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0f3966]"
                >
                  <img
                    src="/images/icons/linktree.webp"
                    alt="Linktree"
                    width={20}
                    height={20}
                    className="block rounded-sm"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Contact Information & Thane Google Map */}
          <div>
            <h4 className="m-0 mb-4 text-base font-bold text-white">
              Contact Thane West Clinic
            </h4>

            <div className="mb-4 flex flex-col gap-2.5 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <LocationOnIcon
                  sx={{ fontSize: 18, color: "#38bdf8", mt: 0.2, flexShrink: 0 }}
                />
                <span>{CLINIC_INFO.address}</span>
              </div>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 text-white/80 no-underline transition-colors hover:text-[#38bdf8]"
              >
                <PhoneInTalkIcon
                  sx={{ fontSize: 17, color: "#38bdf8", flexShrink: 0 }}
                />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="inline-flex items-center gap-2.5 text-white/80 no-underline transition-colors hover:text-[#38bdf8]"
              >
                <EmailIcon
                  sx={{ fontSize: 17, color: "#38bdf8", flexShrink: 0 }}
                />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>

            <div className="h-[160px] w-full overflow-hidden rounded-xl border border-solid border-[#1b528c]">
              <iframe
                title="Dynamic Dental Care Thane Google Map"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <a
              href={CLINIC_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38bdf8] no-underline hover:text-white hover:underline"
            >
              <span>Open Thane Clinic in Google Maps</span>
              <OpenInNewIcon sx={{ fontSize: 14 }} />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-0 border-t border-solid border-[#38bdf8]/20 pt-6 text-center text-xs text-white/80 sm:flex-row sm:text-left">
          <p className="m-0">
            &copy; {new Date().getFullYear()} {CLINIC_INFO.brandName} — Thane
            West. All rights reserved.
          </p>
          <p className="m-0 text-white/80">
            Open All 7 Days: 10:00 AM – 02:00 PM &amp; 05:00 PM – 10:00 PM
          </p>
        </div>
      </div>
    </footer>
  );
}
