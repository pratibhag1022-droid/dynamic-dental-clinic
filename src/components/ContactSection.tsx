"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import AccessibleOutlinedIcon from "@mui/icons-material/AccessibleOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import NearMeOutlinedIcon from "@mui/icons-material/NearMeOutlined";
import { CLINIC_INFO, TREATMENT_INTEREST_OPTIONS } from "@/data/clinicData";
import styles from "./ContactSection.module.css";

interface FormState {
  name: string;
  mobile: string;
  interest: string;
  preferredTime: string;
  message: string;
}

const CONTACT_PHONE_DISPLAY = "+91 97029 55037";
const CONTACT_PHONE_HREF = "tel:+919702955037";
const CONTACT_WHATSAPP_HREF = "https://wa.me/919702955037";

const PREFERRED_TIME_OPTIONS = [
  "Morning (10:00 AM – 02:00 PM)",
  "Evening (05:00 PM – 10:00 PM)",
  "Today — Earliest Available",
  "Tomorrow",
  "This Weekend",
];

const fadeUpVariants = {
  hidden: { opacity: 1, y: 10 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function ToothOutlineIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 3.5C4.8 3.5 3.5 5.3 3.5 7.7C3.5 10.6 5.2 12.6 6 16.4C6.5 19.2 7.3 21 8.8 21C10 21 10.7 17.5 12 17.5C13.3 17.5 14 21 15.2 21C16.7 21 17.5 19.2 18 16.4C18.8 12.6 20.5 10.6 20.5 7.7C20.5 5.3 19.2 3.5 17 3.5C15.1 3.5 13.7 4.7 12 4.7C10.3 4.7 8.9 3.5 7 3.5Z" />
    </svg>
  );
}

export default function ContactSection() {
  const router = useRouter();

  const [form, setForm] = useState<FormState>({
    name: "",
    mobile: "",
    interest: "",
    preferredTime: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = form.name.trim();
    const digitsOnly = form.mobile.replace(/\D/g, "");

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!form.interest) {
      setError("Please select your dental treatment interest.");
      return;
    }

    const trimmedMsg = form.message.trim();
    const combinedMessage = form.preferredTime
      ? trimmedMsg
        ? `Preferred Time: ${form.preferredTime}\n${trimmedMsg}`
        : `Preferred Time: ${form.preferredTime}`
      : trimmedMsg;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          mobile: form.mobile.trim(),
          interest: form.interest,
          message: combinedMessage,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(
          data.error ||
            "Unable to submit appointment request. Please call +91 97029 55037."
        );
        setIsSubmitting(false);
        return;
      }

      const params = new URLSearchParams({
        name: trimmedName,
        mobile: form.mobile.trim(),
        interest: form.interest,
      });

      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setError(
        "Network error while sending your request. Please try again or call +91 97029 55037."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contactform"
      aria-labelledby="contact-heading"
      className={styles.section}
    >
      {/* Subtle Background Tooth Watermark */}
      <svg
        className={styles.toothWatermark}
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M72 34C48 34 34 54 34 80C34 112 52 134 61 174C67 204 76 222 92 222C105 222 112 184 120 184C128 184 135 222 148 222C164 222 173 204 179 174C188 134 206 112 206 80C206 54 192 34 168 34C148 34 134 48 120 48C106 48 92 34 72 34Z"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M90 68C104 68 115 74 124 84"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>

      <div className={styles.container}>
        <div className={styles.mainGrid}>
          {/* Left Column: Editorial Header + Appointment Card */}
          <motion.div
            className={styles.leftCol}
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0}
          >
            <header className={styles.header}>
              <div className={styles.eyebrowRow}>
                <span className={styles.eyebrowText}>VISIT OUR CLINIC</span>
                <span className={styles.eyebrowLine} aria-hidden="true" />
              </div>

              <h2 id="contact-heading" className={styles.heading}>
                Exceptional Dental Care.
                <br />
                <em className={styles.headingItalic}>
                  Closer Than You Think.
                </em>
              </h2>

              <p className={styles.subtitle}>
                Book an appointment, get directions, or reach out to our
                friendly team.
              </p>

              <svg
                className={styles.waveAccent}
                width="196"
                height="14"
                viewBox="0 0 196 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10C48 2 106 14 194 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </header>

            <div className={styles.appointmentCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardHeaderIcon} aria-hidden="true">
                  <CalendarMonthOutlinedIcon sx={{ fontSize: 30 }} />
                </div>
                <div>
                  <h3 className={styles.cardHeaderTitle}>
                    Book an Appointment
                  </h3>
                  <p className={styles.cardHeaderSubtitle}>
                    Take the first step towards a healthier, brighter smile.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className={styles.formBody}
                noValidate
              >
                <div className={styles.inputsGrid}>
                  <div className={styles.inputShell}>
                    <span className={styles.inputIcon} aria-hidden="true">
                      <PersonOutlineIcon sx={{ fontSize: 18 }} />
                    </span>
                    <input
                      id="appt-name"
                      name="name"
                      type="text"
                      required
                      aria-label="Full Name"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.inputShell}>
                    <span className={styles.inputIcon} aria-hidden="true">
                      <PhoneOutlinedIcon sx={{ fontSize: 18 }} />
                    </span>
                    <input
                      id="appt-mobile"
                      name="mobile"
                      type="tel"
                      required
                      aria-label="Mobile Number"
                      placeholder="+91 98XXX XXXXX"
                      value={form.mobile}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, mobile: e.target.value }))
                      }
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.inputShell}>
                    <span className={styles.inputIcon} aria-hidden="true">
                      <ToothOutlineIcon size={17} />
                    </span>
                    <select
                      id="appt-interest"
                      name="interest"
                      required
                      aria-label="Select Your Interest"
                      value={form.interest}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          interest: e.target.value,
                        }))
                      }
                      className={`${styles.select} ${
                        !form.interest ? styles.selectPlaceholder : ""
                      }`}
                    >
                      <option value="" disabled>
                        Select Your Interest
                      </option>
                      {TREATMENT_INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.inputShell}>
                    <span className={styles.inputIcon} aria-hidden="true">
                      <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
                    </span>
                    <select
                      id="appt-preferred-time"
                      name="preferredTime"
                      aria-label="Preferred Date or Time"
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredTime: e.target.value,
                        }))
                      }
                      className={`${styles.select} ${
                        !form.preferredTime ? styles.selectPlaceholder : ""
                      }`}
                    >
                      <option value="">Preferred Date/Time</option>
                      {PREFERRED_TIME_OPTIONS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.textareaShell}>
                  <span className={styles.textareaIcon} aria-hidden="true">
                    <ChatBubbleOutlineIcon sx={{ fontSize: 17 }} />
                  </span>
                  <textarea
                    id="appt-message"
                    name="message"
                    rows={3}
                    maxLength={300}
                    aria-label="Tell us about your dental concern"
                    placeholder="Tell us about your dental concern (optional)"
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className={styles.textarea}
                  />
                  <span className={styles.charCounter}>
                    {form.message.length} / 300
                  </span>
                </div>

                {error && <p className={styles.errorText}>{error}</p>}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitBtn}
                >
                  {isSubmitting ? (
                    <>
                      <span
                        className={styles.btnSpinner}
                        aria-hidden="true"
                      />
                      <span>Booking Appointment...</span>
                    </>
                  ) : (
                    <>
                      <span>Request Appointment</span>
                      <ArrowForwardIcon sx={{ fontSize: 18 }} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right Column: Stacked Info Cards + Embedded Map */}
          <motion.div
            className={styles.rightCol}
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.12}
          >
            {/* Card 1: Clinic Hours */}
            <div className={`${styles.infoCard} ${styles.hoursCard}`}>
              <div className={styles.cardLeadGroup}>
                <span className={styles.softCircleIcon} aria-hidden="true">
                  <AccessTimeIcon sx={{ fontSize: 20 }} />
                </span>
                <h3 className={styles.cardLeadTitle}>Clinic Hours</h3>
              </div>

              <div className={styles.hoursDetails}>
                <span className={styles.hoursDays}>Monday – Sunday</span>
                <span className={styles.hoursRange}>
                  10:00 AM – 02:00 PM &amp; 05:00 PM – 10:00 PM
                </span>
              </div>

              <span className={styles.openAllDays}>Open All 7 Days</span>
            </div>

            {/* Card 2: Talk to Our Team */}
            <div className={`${styles.infoCard} ${styles.teamCard}`}>
              <div className={styles.cardLeadGroup}>
                <span className={styles.softCircleIcon} aria-hidden="true">
                  <PhoneInTalkOutlinedIcon sx={{ fontSize: 20 }} />
                </span>
                <div className={styles.teamTextBlock}>
                  <h3 className={styles.cardLeadTitle}>Talk to Our Team</h3>
                  <p className={styles.teamSubtext}>
                    Have a question or need help with your visit?
                  </p>
                </div>
              </div>

              <div className={styles.teamActions}>
                <a href={CONTACT_PHONE_HREF} className={styles.callActionBtn}>
                  <PhoneOutlinedIcon sx={{ fontSize: 16 }} />
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={CONTACT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.whatsappActionBtn}
                >
                  <WhatsAppIcon sx={{ fontSize: 17 }} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Card 3: Three-Item Feature Strip */}
            <div className={`${styles.infoCard} ${styles.featuresStrip}`}>
              <div className={styles.featureItem}>
                <span className={styles.featureIconBox} aria-hidden="true">
                  <LocalParkingOutlinedIcon sx={{ fontSize: 18 }} />
                </span>
                <div>
                  <p className={styles.featureTitle}>Convenient Location</p>
                  <p className={styles.featureSubtitle}>Thane West, Rabodi</p>
                </div>
              </div>

              <div className={styles.featureItem}>
                <span className={styles.featureIconBox} aria-hidden="true">
                  <AccessibleOutlinedIcon sx={{ fontSize: 18 }} />
                </span>
                <div>
                  <p className={styles.featureTitle}>Wheelchair Accessible</p>
                  <p className={styles.featureSubtitle}>
                    Comfortable and inclusive
                  </p>
                </div>
              </div>

              <div className={styles.featureItem}>
                <span className={styles.featureIconBox} aria-hidden="true">
                  <EventAvailableOutlinedIcon sx={{ fontSize: 18 }} />
                </span>
                <div>
                  <p className={styles.featureTitle}>Walk-ins Welcome</p>
                  <p className={styles.featureSubtitle}>
                    Prior appointments prioritized
                  </p>
                </div>
              </div>
            </div>

            {/* Card 4: Visit Dynamic Dental Care + Google Map */}
            <div className={`${styles.infoCard} ${styles.locationCard}`}>
              <div className={styles.locationInfo}>
                <div>
                  <div className={styles.locationHeadingRow}>
                    <LocationOnOutlinedIcon
                      sx={{ fontSize: 20, color: "#082341", flexShrink: 0 }}
                    />
                    <h3 className={styles.locationHeading}>
                      Visit Dynamic Dental Care
                    </h3>
                  </div>
                  <p className={styles.locationAddress}>
                    Shop No. 50, Gr Floor, Revati T1 Building, Akash Ganga
                    Co-operative Housing Society, Opp. Saraswati School, 2nd
                    Rabodi, Thane West, Thane, Maharashtra 400601
                  </p>
                </div>

                <a
                  href={CLINIC_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directionsBtn}
                >
                  <NearMeOutlinedIcon sx={{ fontSize: 16 }} />
                  <span>Get Directions on Google Maps</span>
                  <ArrowForwardIcon sx={{ fontSize: 15 }} />
                </a>
              </div>

              <div className={styles.mapPane}>
                <iframe
                  title="Dynamic Dental Care Thane West Location Map"
                  src={CLINIC_INFO.googleMapsEmbedUrl}
                  className={styles.mapIframe}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
