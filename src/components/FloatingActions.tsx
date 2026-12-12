"use client";

import React, { useEffect, useState } from "react";
import { Box, IconButton } from "@mui/material";
import CallIcon from "@mui/icons-material/Call";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { CLINIC_INFO } from "@/data/clinicData";

export default function FloatingActions() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Bottom-left WhatsApp Button */}
      <Box
        sx={{
          position: "fixed",
          bottom: 18,
          left: 16,
          zIndex: 30,
        }}
      >
        <a
          href={CLINIC_INFO.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp with Dynamic Dental Care Thane"
        >
          <img
            src="/images/whatsapp.webp"
            alt="WhatsApp"
            width={44}
            height={44}
            style={{
              display: "block",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          />
        </a>
      </Box>

      {/* Bottom-right Call Button */}
      <Box
        sx={{
          position: "fixed",
          bottom: 18,
          right: 16,
          zIndex: 30,
        }}
      >
        <IconButton
          component="a"
          href={CLINIC_INFO.phoneHref}
          aria-label="Call Dynamic Dental Care Thane"
          sx={{
            backgroundColor: "#0ea5e9",
            color: "#071e38",
            width: 44,
            height: 44,
            borderRadius: "8px",
            border: "1px solid #38bdf8",
            boxShadow: "0 8px 20px rgba(7, 30, 56, 0.28)",
            "&:hover": {
              backgroundColor: "#38bdf8",
              color: "#071e38",
            },
          }}
        >
          <CallIcon />
        </IconButton>
      </Box>

      {/* Scroll-to-Top Floating Button */}
      {showTopBtn && (
        <div className="top-to-btm">
          <div className="icon-position">
            <button
              type="button"
              onClick={scrollToTop}
              className="icon-style"
              aria-label="Scroll to top"
            >
              <KeyboardArrowUpIcon />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
