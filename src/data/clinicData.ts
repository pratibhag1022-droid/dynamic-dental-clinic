export interface TreatmentItem {
  id: number;
  cover: string;
  title: string;
  description: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  founderBadge: string;
  role: string;
  experienceBadge: string;
  image: string;
  alt: string;
  shortBio: string;
  secondaryBio: string;
  specialties: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  image: string;
  quote: string;
}

export interface EquipmentItem {
  id: string;
  number: string;
  title: string;
  image: string;
  alt: string;
  description: string;
  features: [string, string];
  containImage?: boolean;
}

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
}

export const CLINIC_INFO = {
  brandName: "Dynamic Dental Care",
  tagline: "Trusted dental clinic in Thane West.",
  heroHeading: "Your Journey to Dental Wellness Starts Here!",
  phoneDisplay: "+919702955057",
  phoneHref: "tel:+919702955057",
  whatsappHref: "https://wa.me/+919702955057",
  email: "Dynamicdentalcare2013@gmail.com",
  emailHref: "mailto:Dynamicdentalcare2013@gmail.com",
  branchName: "Thane",
  address:
    "Shop No. 50, Gr Floor, Revati T1 Building, Akash Ganga Co-operative Housing Society, opp. Saraswati School, 2nd Rabodi, Thane West, Thane, Maharashtra 400601",
  workingHours: [
    "Monday to Sunday:",
    "10:00 AM – 02:00 PM",
    "05:00 PM – 10:00 PM",
  ],
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15071.132131692939!2d72.9851153!3d19.2046766!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b936d2fde0c1%3A0xf5ef3c3e031df47f!2sDynamic%20Dental%20Care%20-%20Best%20dentist%20in%20thane!5e0!3m2!1sen!2sin!4v1715864246797!5m2!1sen!2sin",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dynamic+Dental+Care+-+Best+dentist+in+thane&query_place_id=ChIJwdz90ja55zsRf_QdAz487_U",
  googleReviewsUrl:
    "https://www.google.com/maps/place/Dynamic+Dental+Clinic+Thane+West/@19.2023223,72.9855007,17z/data=!4m8!3m7!1s0x3be7b936d2fde0c1:0xf5ef3c3e031df47f!8m2!3d19.2023223!4d72.9855007!9m1!1b1!16s%2Fg%2F11bzt5nkpj",
  social: {
    facebook: "https://www.facebook.com/dranujdynamicdentalcare/",
    instagram: "https://www.instagram.com/dranuj6344/",
    justdial: "https://jsdl.in/DT-43QAIIEQQYA",
    linktree: "https://linktr.ee/DynamicDentalCare",
  },
  footerDescription:
    "Looking for a dental clinic in Thane West? We’re here for you, conveniently located in 2nd Rabodi to serve the Thane West community. Whether you're in Thane or nearby, we’re happy to welcome you!",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#aboutus" },
  { label: "Doctors", href: "#Doctors" },
  { label: "Treatments", href: "#treatments" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contactform" },
];

export const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#aboutus" },
  { label: "Treatments", href: "#treatments" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Gallery", href: "#gallery" },
];

export const HERO_STATS = [
  { count: 4000, label: "Crowns & Bridges" },
  { count: 1000, label: "Dental Implants" },
  { count: 5000, label: "Root Canal Treatments" },
  { count: 500, label: "Smile Makeovers" },
];

export const THANE_ABOUT = {
  eyebrow: "ABOUT DYNAMIC DENTAL CARE",
  heading: "Comprehensive Family Dental Clinic in Thane West",
  intro:
    "Dynamic Dental Care is a modern dental clinic in Rabodi, Thane West, offering comprehensive oral healthcare for children, adults and senior citizens. From routine dental check-ups and preventive care to advanced dental implants, root canal treatments and smile makeovers, we provide personalised dental solutions under one roof.",
  introSecondary:
    "Founded by Dr. Anuj Mishra, Dental Surgeon and Implantologist, and co-founded by Dr. Shweta Mishra, our clinic combines clinical experience, modern dental technology and a patient-focused approach to deliver quality dental care in a comfortable and welcoming environment.",
  highlights: [
    "Experienced Dental Surgeons",
    "Modern Dental Infrastructure",
    "Complete Family Dentistry",
    "Patient-Centric Treatment Planning",
  ],
  outro:
    "Looking for a dental clinic near you that caters to your entire family's oral healthcare needs? Visit Dynamic Dental Care in Thane West for personalised dental treatments focused on your comfort, oral health and long-term well-being.",
  ctaLabel: "Schedule Your Dental Appointment",
  locationBadge: {
    title: "Thane West",
    subtitle: "Trusted Family Dental Clinic",
  },
  images: [
    "/images/Thane/newclinic/thane1.jpg",
    "/images/Thane/newclinic/thane2.jpg",
    "/images/Thane/newclinic/thane3.jpg",
    "/images/Thane/newclinic/thane4.jpg",
    "/images/Thane/newclinic/thane5.jpg",
  ],
};

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 1,
    cover: "/images/services/rootcanal5.jpg",
    title: "General Dentistry",
    description:
      "Our general dentistry services encompass routine check-ups, cleanings, and treatments for common dental issues, ensuring your oral health is in top condition.",
  },
  {
    id: 2,
    cover: "/images/services/teethimplant3.jpg",
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with our cosmetic dentistry services, including teeth whitening, veneers, and smile makeovers, tailored to enhance your confidence and appearance.",
  },
  {
    id: 3,
    cover: "/images/services/fullconstr2.jpg",
    title: "Dental Implants",
    description:
      "Restore missing teeth with dental implants, the gold standard in tooth replacement, providing a durable and natural-looking solution for a complete smile.",
  },
  {
    id: 4,
    cover: "/images/services/braces2.jpg",
    title: "Orthodontics",
    description:
      "Straighten your teeth and correct bite issues with our orthodontic treatments, including traditional braces and clear aligners, for a beautifully aligned smile.",
  },
  {
    id: 5,
    cover: "/images/services/bridges1.jpg",
    title: "Root Canal Therapy",
    description:
      "Save infected or damaged teeth with root canal therapy, a pain-relieving procedure that preserves your natural teeth and prevents further oral health complications.",
  },
  {
    id: 6,
    cover: "/images/services/teethwhite2.jpg",
    title: "Periodontal Care",
    description:
      "Maintain healthy gums with our periodontal care services, including deep cleanings and treatments for gum disease, ensuring the foundation of your smile remains strong.",
  },
  {
    id: 7,
    cover: "/images/services/dentalimplant2.jpeg",
    title: "Oral Surgery",
    description:
      "From tooth extractions to wisdom teeth removal, our oral surgery procedures are performed with precision and care to address various dental concerns effectively.",
  },
  {
    id: 8,
    cover: "/images/services/veeners1.jpg",
    title: "Pediatric Dentistry",
    description:
      "Ensure your child's oral health with our pediatric dentistry services, focused on preventive care, early intervention, and creating a positive dental experience for young patients.",
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-anuj-mishra",
    name: "Dr. Anuj Mishra",
    founderBadge: "Founder",
    role: "BDS | Dental Surgeon & Implantologist",
    experienceBadge: "13 Years of Experience",
    image: "/images/dr/dr1.jpg",
    alt: "Dr. Anuj Mishra - Dental Surgeon & Implantologist at Dynamic Dental Care Thane West",
    shortBio:
      "With 13 years of clinical experience, Dr. Anuj Mishra focuses on implant dentistry, restorative dentistry and comprehensive smile rehabilitation.",
    secondaryBio:
      "Whether you need to replace missing teeth, restore damaged teeth or improve your smile, he focuses on personalised treatment planning, dental function and long-term oral health.",
    specialties: [
      "Dental Implants",
      "Full Mouth Rehabilitation",
      "Smile Designing",
      "Root Canal Treatment",
      "Crowns & Bridges",
    ],
    ctaLabel: "Book Consultation with Dr. Anuj",
  },
  {
    id: "dr-shweta-mishra",
    name: "Dr. Shweta Mishra",
    founderBadge: "Co-Founder",
    role: "Dental Surgeon | General & Cosmetic Dentist",
    experienceBadge: "10+ Years of Experience",
    image: "/images/dr/dr2.jpg",
    alt: "Dr. Shweta Mishra - Dental Surgeon & Cosmetic Specialist at Dynamic Dental Care Thane West",
    shortBio:
      "With over a decade of clinical experience, Dr. Shweta Mishra focuses on general, restorative and cosmetic dentistry, helping patients restore their dental health and enhance their smiles.",
    secondaryBio:
      "Her compassionate approach combines personalised treatment planning with attention to patient comfort, dental function and smile aesthetics.",
    specialties: [
      "Cosmetic Dentistry",
      "Smile Enhancement",
      "Root Canal Treatment",
      "Crowns & Bridges",
      "General Dentistry",
    ],
    ctaLabel: "Enquire About Consultation with Dr. Shweta",
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    src: "/images/clinicphotos/gallery1.jpg",
    alt: "Dr. Anuj Mishra and dental assistant performing gentle chairside care at Dynamic Dental Care Thane West",
    title: "Precision Chairside Care",
    caption: "Focused, gentle dental treatment led by Dr. Anuj Mishra and team.",
    category: "Clinical Care",
  },
  {
    src: "/images/clinicphotos/gallery2.jpg",
    alt: "Dr. Shweta Mishra consulting and treating a patient in the sterile operatory",
    title: "Compassionate Consultation",
    caption: "Calm, reassuring chairside care with Dr. Shweta Mishra.",
    category: "Patient Care",
  },
  {
    src: "/images/clinicphotos/gallery3.jpg",
    alt: "Dr. Anuj Mishra and assistant performing restorative dental procedure",
    title: "Sterile Clinical Excellence",
    caption: "Coordinated, hygienic treatment inside our Thane West operatory.",
    category: "Clinical Care",
  },
  {
    src: "/images/clinicphotos/gallery4.jpg",
    alt: "Happy patient with Dr. Anuj Mishra and dental assistant after treatment",
    title: "Confident Post-Treatment Smiles",
    caption: "Satisfied patient sharing a confident smile with our clinical team.",
    category: "Patient Care",
  },
  {
    src: "/images/clinicphotos/gallery5.jpg",
    alt: "Dr. Anuj Mishra and clinical assistant during detailed dental procedure",
    title: "Attentive Dental Expertise",
    caption: "Detail-oriented care tailored for comfort and precision.",
    category: "Clinical Care",
  },
  {
    src: "/images/clinicphotos/gallery6.jpg",
    alt: "Dr. Anuj Mishra, Dr. Shweta Mishra, and dental team at Dynamic Dental Care Thane West",
    title: "Our Dedicated Dental Team",
    caption: "Experienced specialists and care assistants committed to your smile.",
    category: "Clinic Team",
  },
  {
    src: "/images/clinicphotos/gallery7.jpg",
    alt: "Dynamic Dental Care Thane West reception desk and care coordinators",
    title: "Warm Clinic Reception",
    caption: "Friendly care coordinators welcoming families to our Thane West clinic.",
    category: "Clinic Moments",
  },
  {
    src: "/images/clinicphotos/gallery8.jpg",
    alt: "Modern dual-chair dental operatory with Dr. Anuj Mishra and Dr. Shweta Mishra attending patients",
    title: "Modern Dual-Chair Suite",
    caption: "Equipped modern operatories delivering timely family dental care.",
    category: "Clinic Moments",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Priyanka Dutta",
    image: "/images/mentors/testi4.jpeg",
    quote:
      "Doctor Shweta is very professional. She was very thorough. I went for dental filling, she made sure the entire procedure is painless and as comfortable as can be for me. The filling were absolutely precise. Thank you so much.",
  },
  {
    id: 2,
    name: "Shailja Shukla",
    image: "/images/mentors/testi5.jpeg",
    quote:
      "I consulted Dr Shweta and Dr Anuj for my mother's root canal, the treatment which my mom received is the best. My mother is very happy, she smiles confidently. Highly recommend! Thank you so much to them.",
  },
  {
    id: 3,
    name: "DHRUV CHAWDA",
    image: "/images/mentors/testi6.jpeg",
    quote:
      "Excellent diagnosis and treatment.. Complete resolution of all the dental problems that I was suffering since 2 years .. Good staff.. Thanks Doctor",
  },
  {
    id: 4,
    name: "Shrinand Sagavkar",
    image: "/images/mentors/testi1.jpeg",
    quote:
      "Very excellent treatment. I am totally satisfied and happy because I have prolonged dental and Gums issues so many years I can't brush after removing some teeth and route canal and installing dental bridge. My problem is solved. Thanks to Dr. Mishra",
  },
  {
    id: 5,
    name: "Siddhi Sakpal",
    image: "/images/mentors/testi2.jpeg",
    quote:
      "Used digital cap impression to make the job much easier. It was a good experience😊",
  },
  {
    id: 6,
    name: "Ranjeet Mishra",
    image: "/images/mentors/testi3.jpeg",
    quote:
      "Doctor is very co- operative and supportive. I had been in her contact since 2019, very nice experience.",
  },
];

export const EQUIPMENTS: EquipmentItem[] = [
  {
    id: "dental-scanner",
    number: "01",
    title: "Dental Scanner",
    image: "/images/equip/eqip21.jpg",
    alt: "Course Dental Scanner",
    description:
      "Captures fast, high-resolution 3D digital impressions of your teeth for crowns, veneers, and aligners without traditional putty trays.",
    features: ["Zero Mess", "3D Precision"],
  },
  {
    id: "digital-x-ray",
    number: "02",
    title: "Digital X Ray",
    image: "/images/equip/equip22.jpg",
    alt: "Course Digital X Ray",
    description:
      "Delivers crystal-clear diagnostic radiographs in seconds so our doctors can plan root canals and implants with complete clarity.",
    features: ["Low Radiation", "Instant Imaging"],
  },
  {
    id: "dental-loupes",
    number: "03",
    title: "Dental Loupes",
    image: "/images/equip/equip23.jpg",
    alt: "Course Dental Loupes",
    description:
      "High-magnification optical loupes with focused illumination allow micro-level precision during delicate restorative and cosmetic procedures.",
    features: ["HD Magnification", "Pinpoint Accuracy"],
  },
  {
    id: "portable-x-ray",
    number: "04",
    title: "Portable X Ray",
    image: "/images/equip/equip24.jpg",
    alt: "Course Portable X Ray",
    description:
      "Ergonomic handheld imaging unit engineered for quick chairside diagnostics without moving patients between rooms.",
    features: ["Chairside Ready", "Ultra-Low Dose"],
    containImage: true,
  },
];

export const TREATMENT_INTEREST_OPTIONS = [
  "General Dental Checkup",
  "Root Canal Treatment",
  "Dental Implants",
  "Braces & Clear Aligners",
  "Teeth Whitening & Cleaning",
  "Pediatric Dentistry",
  "Other Inquiry",
];
