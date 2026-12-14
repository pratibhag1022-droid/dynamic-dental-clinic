import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinicData";

export const metadata: Metadata = {
  title: "Thank You | Dynamic Dental Care Thane West",
  description:
    "Your appointment request has been received by Dynamic Dental Care in Thane West.",
  robots: {
    index: false,
    follow: false,
  },
};

function readParam(value: string | string[] | undefined): string {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value) && typeof value[0] === "string") {
    return value[0].trim();
  }
  return "";
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams?: {
    name?: string | string[];
    mobile?: string | string[];
    interest?: string | string[];
  };
}) {
  const patientName = readParam(searchParams?.name);
  const mobile = readParam(searchParams?.mobile);
  const interest = readParam(searchParams?.interest);

  return (
    <div className="flex min-h-screen flex-col bg-[#d6e9fc]">
      {/* Top Clinic Header Bar */}
      <header className="w-full bg-[#022B69] px-5 shadow-md md:px-6">
        <div className="mx-auto flex h-[76px] max-w-[1140px] items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-xl bg-white px-2.5 py-1 shadow-sm"
          >
            <img
              src="/images/ddclogo1.png"
              alt="Dynamic Dental Care Thane West"
              width={144}
              height={64}
              className="block h-12 w-auto object-contain sm:h-14"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-[#022B69] no-underline shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e6f3fc] hover:text-[#022B69] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Confirmation Card */}
      <main className="flex flex-1 items-center justify-center px-5 py-12 md:px-6 md:py-16">
        <div className="mx-auto w-full max-w-[820px]">
          <section
            aria-labelledby="thank-you-heading"
            className="premium-dark-box premium-dark-box-static rounded-3xl p-7 text-center sm:p-10 md:p-12"
          >
            <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-solid border-[#38bdf8] bg-[#071e38] text-[#38bdf8] shadow-sm">
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>

            <div className="mb-3">
              <span className="inline-flex items-center rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#38bdf8]">
                APPOINTMENT REQUEST RECEIVED
              </span>
            </div>

            <h1
              id="thank-you-heading"
              className="m-0 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Thank You{patientName ? `, ${patientName}` : ""}!
            </h1>

            <p className="mx-auto mt-4 mb-0 max-w-xl text-base leading-relaxed text-white/80">
              Your appointment request has been submitted to our Thane West clinic
              team. Our coordinator will reach out shortly
              {mobile ? ` on ${mobile}` : ""} to finalize your preferred
              consultation slot.
            </p>

            {/* Summary Details Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-solid border-[#38bdf8]/25 bg-[#071e38] p-5 text-left sm:grid-cols-3">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#38bdf8]">
                  Patient
                </span>
                <span className="mt-1 block text-sm font-semibold text-white break-words">
                  {patientName || "Valued Patient"}
                </span>
              </div>

              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#38bdf8]">
                  Mobile Number
                </span>
                <span className="mt-1 block text-sm font-semibold text-white break-words">
                  {mobile || "+91 97029 55037"}
                </span>
              </div>

              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#38bdf8]">
                  Treatment Interest
                </span>
                <span className="mt-1 block text-sm font-semibold text-white break-words">
                  {interest || "Dental Consultation"}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#0ea5e9] px-7 py-3 text-sm font-bold text-[#071e38] no-underline shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38bdf8] hover:text-[#071e38]"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
                <span>Return to Website</span>
              </Link>

              <a
                href="tel:+919702955037"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-6 py-3 text-sm font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:text-[#38bdf8]"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call +91 97029 55037</span>
              </a>

              <a
                href="https://wa.me/919702955037"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-[#1b528c] bg-[#071e38] px-6 py-3 text-sm font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:text-[#38bdf8]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp Clinic</span>
              </a>
            </div>
          </section>

          {/* Clinic Location & Hours Reminder */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="premium-dark-box premium-dark-box-static rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Thane West Clinic</span>
              </div>
              <p className="mt-2 mb-0 text-xs leading-relaxed text-white/80">
                {CLINIC_INFO.address}
              </p>
              <a
                href={CLINIC_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#38bdf8] no-underline hover:underline"
              >
                <span>Open in Google Maps</span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>

            <div className="premium-dark-box premium-dark-box-static rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Clinic Timings (Open All 7 Days)</span>
              </div>
              <p className="mt-2 mb-0 text-xs leading-relaxed text-white/80">
                Monday to Sunday:
                <strong className="mt-1 block text-sm font-bold text-white">
                  10:00 AM – 02:00 PM &amp; 05:00 PM – 10:00 PM
                </strong>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
