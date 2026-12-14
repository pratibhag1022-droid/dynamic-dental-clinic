"use client";

import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteIcon from "@mui/icons-material/Favorite";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import { HERO_STATS, NAV_LINKS } from "@/data/clinicData";

function StatBadgeIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-solid border-white/25 bg-white/15 text-white shadow-inner sm:h-11 sm:w-11">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4 sm:h-5 sm:w-5"
          aria-hidden="true"
        >
          <path d="M4 17.5L3 8L7.8 12L12 6.5L16.2 12L21 8L20 17.5H4ZM4.5 19H19.5V20.5H4.5V19Z" />
        </svg>
      </span>
    );
  }
  if (index === 1) {
    return (
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-solid border-white/25 bg-white/15 text-white shadow-inner sm:h-11 sm:w-11">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4 sm:h-5 sm:w-5"
          aria-hidden="true"
        >
          <path d="M8.2 3C6.1 3 4.8 4.6 4.8 6.8C4.8 8.7 5.9 10.1 6.6 12H17.4C18.1 10.1 19.2 8.7 19.2 6.8C19.2 4.6 17.9 3 15.8 3C14.1 3 13 3.9 12 3.9C11 3.9 9.9 3 8.2 3ZM8.5 13.8H15.5L14.6 16H9.4L8.5 13.8ZM9.7 17.5H14.3L13.4 20.8C13.2 21.5 12.6 22 12 22C11.4 22 10.8 21.5 10.6 20.8L9.7 17.5Z" />
        </svg>
      </span>
    );
  }
  if (index === 2) {
    return (
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-solid border-white/25 bg-white/15 text-white shadow-inner sm:h-11 sm:w-11">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4 sm:h-5 sm:w-5"
          aria-hidden="true"
        >
          <path d="M7.5 3.5C5.2 3.5 4 5.3 4 7.7C4 10.5 5.6 12.5 6.3 16.2C6.8 19 7.6 21 9 21C10.2 21 10.8 17.5 12 17.5C13.2 17.5 13.8 21 15 21C16.4 21 17.2 19 17.7 16.2C18.4 12.5 20 10.5 20 7.7C20 5.3 18.8 3.5 16.5 3.5C14.7 3.5 13.4 4.7 12 4.7C10.6 4.7 9.3 3.5 7.5 3.5Z" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-solid border-white/25 bg-white/15 text-white shadow-inner sm:h-11 sm:w-11">
      <AutoAwesomeIcon sx={{ fontSize: { xs: 18, sm: 21 } }} />
    </span>
  );
}

const TRUST_HIGHLIGHTS = [
  { label: "Experienced Dental Surgeons", Icon: PersonIcon },
  { label: "Modern Dental Technology", Icon: DevicesOutlinedIcon },
  { label: "Comfort-Focused Dentistry", Icon: FavoriteIcon },
  { label: "Complete Family Dental Care", Icon: VerifiedUserIcon },
];

export default function HeaderHero() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace(/^#/, "");
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      window.scrollTo({ top, behavior: "smooth" });

      if (id === "contactform") {
        setTimeout(() => {
          const nameInput = document.getElementById("appt-name");
          nameInput?.focus({ preventScroll: true });
        }, 450);
      }
    }
  };

  return (
    <div id="home" className="w-full bg-[#06234d]">
      {/* Deep Navy Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-[#06234d] px-4 shadow-md sm:px-5 md:px-6">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-3 sm:h-[76px] sm:gap-4">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden">
            <IconButton
              color="inherit"
              aria-label="Open navigation menu"
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{ color: "#ffffff" }}
            >
              <MenuIcon />
            </IconButton>
          </div>

          {/* Clinic Logo / Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="inline-flex shrink-0 items-center rounded-xl bg-white px-2 py-1 shadow-sm sm:px-2.5"
          >
            <img
              src="/images/ddclogo1.png"
              alt="Dynamic Dental Care Thane West"
              width={144}
              height={64}
              className="block h-10 w-auto object-contain sm:h-12 lg:h-14"
            />
          </a>

          {/* Compact Mobile Book Now CTA */}
          <div className="flex shrink-0 items-center sm:hidden">
            <a
              href="#contactform"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contactform");
              }}
              className="inline-flex items-center whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#06234d] no-underline shadow-sm"
            >
              <span>Book Now</span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`pb-0.5 text-[13.5px] font-semibold tracking-tight whitespace-nowrap text-white no-underline transition-colors duration-200 hover:text-[#9be0ff] xl:text-[15px] ${
                  idx === 0
                    ? "border-0 border-b-2 border-solid border-white/85"
                    : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Primary White Pill CTA */}
          <div className="hidden shrink-0 items-center sm:flex">
            <a
              href="#contactform"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contactform");
              }}
              className="inline-flex items-center whitespace-nowrap rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[#06234d] no-underline shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e6f3fc] hover:text-[#06234d] xl:px-6 xl:py-2.5 xl:text-sm"
            >
              <span>Book Appointment</span>
            </a>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 250,
            pt: 2,
            backgroundColor: "#06234d",
            color: "#ffffff",
          },
        }}
      >
        <List>
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              sx={{
                py: 1.5,
                px: 3,
                "&:hover": { backgroundColor: "#0b3470" },
              }}
            >
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  fontWeight: 600,
                  fontSize: "15px",
                  color: "#ffffff",
                }}
              />
            </ListItemButton>
          ))}
        </List>
        <div className="px-4 pt-3 pb-4">
          <a
            href="#contactform"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contactform");
            }}
            className="flex w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#06234d] no-underline shadow-sm"
          >
            Book Appointment
          </a>
        </div>
      </Drawer>

      {/* Full-Bleed Clinic Interior Hero Section */}
      <section className="relative overflow-hidden bg-[#f4f8fc]">
        {/* Actual Full-Bleed Clinic Interior Photo */}
        <img
          src="/images/hero1.jpg"
          alt="Dynamic Dental Care treatment room interior in Thane West"
          className="pointer-events-none absolute inset-0 block h-full w-full select-none object-cover object-[72%_center] md:object-[64%_center]"
        />

        {/* Bright White Left Scrim Fading Cleanly Into the Clinic Interior on the Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.95)_0%,_rgba(248,251,255,0.90)_58%,_rgba(241,247,253,0.72)_100%)] md:bg-[linear-gradient(90deg,_rgba(255,255,255,0.98)_0%,_rgba(255,255,255,0.95)_32%,_rgba(247,251,255,0.82)_47%,_rgba(255,255,255,0.22)_65%,_rgba(255,255,255,0)_85%)]"
        />

        {/* Hero Foreground Container */}
        <div className="relative z-10 mx-auto max-w-[1180px] px-4 pt-8 pb-7 sm:px-5 sm:pt-14 sm:pb-10 md:px-6 lg:pt-16 lg:pb-12">
          <div className="max-w-[540px]">
            {/* Welcome Pill Badge */}
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-solid border-[#cbdcf0] bg-white/95 px-3 py-1.5 shadow-[0_4px_14px_rgba(6,35,77,0.06)] sm:px-3.5">
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#e0edff] text-[#1d5fb8]">
                <VerifiedUserIcon sx={{ fontSize: 12 }} />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.11em] text-[#1e3a5f] sm:text-[11px] sm:tracking-[0.14em]">
                WELCOME TO DYNAMIC DENTAL CARE
              </span>
            </div>

            {/* Bold 2-Line Headline */}
            <h1 className="m-0 text-[30px] font-extrabold leading-[1.1] tracking-tight text-[#082341] sm:text-[44px] lg:text-[50px]">
              <span className="block">Your Trusted Dental</span>
              <span className="block">
                Clinic in <span className="text-[#1d5fb8]">Thane West</span>
              </span>
            </h1>

            {/* Clinic Description */}
            <p className="mt-4 mb-0 max-w-[490px] text-[14.5px] leading-relaxed text-[#334155] sm:text-[16px]">
              From relieving tooth pain and replacing missing teeth to enhancing
              your smile, experience personalised dental care with experienced
              dental surgeons, modern technology and a patient-first approach.
            </p>

            {/* Primary & Secondary Action Pills */}
            <div className="mt-6 flex flex-col gap-3 min-[440px]:flex-row min-[440px]:flex-wrap min-[440px]:items-center sm:gap-3.5">
              <a
                href="#contactform"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contactform");
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1b57ad] to-[#2563eb] px-6 py-3 text-[14.5px] font-bold text-white no-underline shadow-[0_10px_24px_rgba(29,95,184,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#164a96] hover:to-[#1d5fb8] hover:text-white min-[440px]:w-auto"
              >
                <span>Book Appointment</span>
                <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
              </a>

              <a
                href="#treatments"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#treatments");
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-solid border-[#cbd5e1] bg-white px-6 py-3 text-[14.5px] font-semibold text-[#082341] no-underline shadow-[0_4px_14px_rgba(6,35,77,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1d5fb8] hover:bg-[#f8fbff] hover:text-[#082341] min-[440px]:w-auto"
              >
                <span>Explore Treatments</span>
                <ArrowForwardIcon sx={{ fontSize: 17 }} />
              </a>
            </div>

            {/* 2x2 Dark Navy Stat Cards */}
            <div className="mt-7 grid max-w-[495px] grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3.5">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2.5 rounded-2xl border border-solid border-[#38bdf8]/25 bg-gradient-to-br from-[#0b2b54] via-[#072040] to-[#051833] px-3 py-3 shadow-[0_14px_28px_rgba(6,35,77,0.24),inset_0_1px_0_rgba(125,211,252,0.18)] sm:gap-3.5 sm:px-4 sm:py-3.5"
                >
                  <StatBadgeIcon index={idx} />
                  <div className="min-w-0">
                    <div className="text-[18px] font-extrabold leading-tight tracking-tight text-white sm:text-[21px]">
                      {stat.count.toLocaleString("en-IN")}+
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium leading-tight text-[#cbd5e1] sm:text-[12px]">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Deep-Navy Sweeping Wave + Trust Highlights Strip */}
        <div className="relative z-10 mt-1">
          <svg
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block h-9 w-full sm:h-12 lg:h-14"
          >
            <path
              d="M0 12 C340 52 720 56 1080 28 C1260 14 1365 20 1440 32 L1440 60 L0 60 Z"
              fill="#062552"
            />
          </svg>

          <div className="bg-gradient-to-b from-[#062552] to-[#041b3d] px-4 pt-1 pb-6 sm:px-5 md:px-6 md:pb-7">
            <div className="mx-auto max-w-[1060px] rounded-2xl border border-solid border-white/20 bg-[#0b3164]/75 px-4 py-3.5 shadow-sm backdrop-blur-md">
              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                {TRUST_HIGHLIGHTS.map(({ label, Icon }, idx) => (
                  <div
                    key={label}
                    className={`flex items-center justify-center gap-2.5 px-3 text-center ${
                      idx > 0
                        ? "lg:border-0 lg:border-l lg:border-solid lg:border-white/20"
                        : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white"
                    >
                      <Icon sx={{ fontSize: 15 }} />
                    </span>
                    <span className="text-[13px] font-medium text-white/95">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
