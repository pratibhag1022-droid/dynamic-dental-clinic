import type { Metadata, Viewport } from "next";
import ThemeRegistry from "@/components/ThemeRegistry";
import { CLINIC_INFO } from "@/data/clinicData";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dentist in Thane, Dental Clinic in Thane West - Dynamic Dental Care",
  description:
    "Looking for a dental clinic near me in Thane West? Visit Dynamic Dental Care, the best dental clinic in Thane, for exceptional dental care with 12+ years of experience.",
  icons: {
    icon: "/ddclogo.jpg",
  },
  openGraph: {
    title: "Dentist in Thane West - Dynamic Dental Care",
    description:
      "Trusted dental clinic in Thane West led by Dr. Anuj Mishra & Dr. Shweta Mishra. Dental implants, root canal, smile designing, braces & pediatric dentistry.",
    url: "https://www.dynamicdentalcare.in/",
    siteName: "Dynamic Dental Care",
    type: "website",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: CLINIC_INFO.brandName,
    image: "https://www.dynamicdentalcare.in/images/Thane/newclinic/thane1.jpg",
    url: "https://www.dynamicdentalcare.in/",
    telephone: "9702955057",
    priceRange: "$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop No. 50, Gr Floor, Revati T1 Building, Akash Ganga Co-operative Housing Society, opp. Saraswati School, 2nd Rabodi, Thane West",
      addressLocality: "Thane",
      addressRegion: "Maharashtra",
      postalCode: "400601",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.2046766,
      longitude: 72.9851153,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "17:00",
        closes: "22:00",
      },
    ],
    sameAs: CLINIC_INFO.social.facebook,
  },
  {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Dr. Anuj Mishra",
    image: "https://www.dynamicdentalcare.in/images/dr/dr1.jpg",
    url: "https://www.dynamicdentalcare.in/",
    telephone: "9702955057",
    priceRange: "$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop No. 50, Gr Floor, Revati T1 Building, Akash Ganga Co-operative Housing Society, opp. Saraswati School, 2nd Rabodi, Thane West",
      addressLocality: "Thane",
      addressRegion: "Maharashtra",
      postalCode: "400601",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.2046766,
      longitude: 72.9851153,
    },
    sameAs: CLINIC_INFO.social.facebook,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cabin:ital,wght@0,400;0,500;0,600;0,700;1,400;1,700&family=Inter:wght@400;500;600;700&family=Open+Sans:wght@400;600;700&family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
