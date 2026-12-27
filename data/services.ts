import type { Service } from "@/types";

const TCM_IMAGE = "/images/services/traditional-chinese-medicine.png";

export const services: Service[] = [
  // Traditional Chinese Medicine
  {
    slug: "acupuncture",
    category: "Traditional Chinese Medicine",
    title: "Acupuncture",
    shortDescription: "Fine-needle therapy rooted in Traditional Chinese Medicine to support pain relief and balance.",
    description:
      "Acupuncture in East Toronto for pain relief, tension and wellness. Registered acupuncturists offering personalized care with direct billing available today.",
    duration: "Initial 80 min · Follow-Up 60 min",
    priceFrom: 120,
    priceTiers: [
      { label: "Initial 80 min", price: 148 },
      { label: "Follow-Up 60 min", price: 120 },
    ],
    image: "/images/services/acupuncture.jpeg",
    benefits: ["Registered practitioners", "Personalized point selection", "Supports pain relief & relaxation"],
    featured: true,
  },
    {
    slug: "tuina-massage-gua-sha",
    category: "Traditional Chinese Medicine",
    title: "Tuina Massage & Gua Sha",
    shortDescription: "Traditional Chinese bodywork combining massage and gentle scraping technique.",
    description:
      "Tuina Massage and Gua Sha in East Toronto with registered acupuncturists. Tailored TCM bodywork with direct billing available for eligible plan. Book today.",
    duration: "60 min – 90 min",
    priceFrom: 135,
    priceTiers: [
      { label: "60 min", price: 135 },
      { label: "90 min", price: 220 },
    ],
    image: "/images/services/Image.jpg",
    benefits: ["Traditional bodywork technique", "Eases muscular tension", "Can be combined with cupping"],
  },
  {
    slug: "wet-cupping-hijama",
    category: "Traditional Chinese Medicine",
    title: "Wet Cupping (Hijama)",
    shortDescription: "Traditional wet cupping therapy performed with strict hygiene and safety standards.",
    description:
      "Wet cupping, or Hijama, is a traditional therapy that combines cupping with a minor controlled release to support circulation and recovery. Every session follows strict hygiene and single-use protocols under the care of a trained practitioner.",
    duration: "45 min",
    priceFrom: 130,
    image: "/images/gallary/image8.jpg",
    benefits: ["Single-use, sterile equipment", "Traditional technique", "Performed by trained practitioners"],
  },
  {
    slug: "cupping-therapy",
    category: "Traditional Chinese Medicine",
    title: "Cupping Therapy",
    shortDescription: "Dry cupping to help ease muscle tension and support circulation.",
    description:
      "Cupping therapy in East Toronto with registered practitioners. Personalized dry, fire and moving cupping therapy at Relief Plus Wellness. Book online today.",
    duration: "60 min",
    priceFrom: 130,
    image: "/images/services/cupping-therapy.jpeg",
    benefits: ["Eases muscle tension", "Encourages circulation", "Often paired with acupuncture"],
  },
  {
    slug: "cosmetic-acupuncture",
    category: "Traditional Chinese Medicine",
    title: "Cosmetic Acupuncture",
    shortDescription: "A natural, needle-based approach to supporting skin vitality and a refreshed appearance.",
    description:
      "Cosmetic acupuncture in East Toronto with registered acupuncturists. Personalized facial care supporting skin vitality and a naturally refreshed appearance.",
    duration: "Initial 60 min · Follow-Up 45 min",
    priceFrom: 135,
    priceTiers: [
      { label: "Initial 60 min", price: 160 },
      { label: "Follow-Up 45 min", price: 135 },
    ],
    image: "/images/services/cosmetic-acupuncture.jpeg",
    benefits: ["Gentle, needle-based technique", "Complements a wellness routine", "Performed by registered practitioners"],
  },
  {
    slug: "facial-cupping",
    category: "Traditional Chinese Medicine",
    title: "Facial Cupping",
    shortDescription: "Gentle facial cupping designed to support circulation and a refreshed look.",
    description:"Facial cupping in East Toronto for a gentle, personalized wellness experience. Discover quality facial cupping treatments at Relief Plus Wellness. Book now.",
    duration: "60 min",
    priceFrom: 148,
        priceTiers: [
  { label: "Intial 60 min", price: 148 },
  { label: "Follow up, 45 min", price: 125 },
],
    image: "/images/gallary/image10.jpeg",
    benefits: ["Gentle, non-invasive technique", "Supports facial circulation", "Relaxing add-on treatment"],
  },

  // Manual Therapy
//   {
//     slug: " -therapy",
//     category: "  Therapy",
//     title: "  Therapy",
//     shortDescription: "Hands-on   care focused on movement, mobility, and posture.",
//     description:
//       "  therapy in East Toronto with tailored hands-on care for pain, mobility and wellness. Book professional treatments at Relief Plus Wellness today.",
//     duration: "30–45 min",
//     priceFrom: 90,
// priceTiers: [
//   { label: "Initial 45 min", price: 150 },
//   { label: "Follow-up 40 min", price: 110 },
//   { label: "Follow-up 30 min", price: 90 },
// ],
//     image: "/images/services/ -therapy.jpeg",
//     benefits: ["Whole-body, hands-on approach", "Supports mobility & posture", "Tailored to your concerns"],
//     featured: true,
//   },

  // Wellness & Body Care
  {
    slug: "brazilian-lymphatic-drainage",
    category: "Wellness & Body Care",
    title: "Brazilian Lymphatic Drainage",
    shortDescription: "A rhythmic massage technique designed to support the body's natural lymphatic flow.",
    description:
      "Brazilian Lymphatic Drainage in East Toronto. Personalized full-body wellness treatments for relaxation and self-care with Relief Plus Wellness. Book today.",
    duration: "60–90 min",
    priceFrom: 148,
priceTiers: [
  { label: "60 min", price: 148 },
  { label: "90 min", price: 220 },
],
    image: "/images/services/brazilian-lymphatic-drainage.jpeg",
    benefits: ["Rhythmic, gentle technique", "Supports natural lymphatic flow", "Popular for recovery & relaxation"],
    featured: true,
  },
  {
    slug: "thai-oil-massage",
    category: "Wellness & Body Care",
    title: "Thai Oil Massage",
    shortDescription: "A warm oil massage blending gentle stretching with therapeutic pressure.",
    description:
      "Thai Oil Massage in East Toronto with relaxation or deep tissue options. Tailored non-RMT wellness massage in calm, professional clinic setting. Book today.",
    duration: "60–90 min",
    priceFrom: 100,
    priceTiers: [
  { label: "60 min", price: 100 },
  { label: "90 min", price: 148 },
],
    image: "/images/gallary/image4.jpg",
    benefits: ["Full-body relaxation", "Combines oils & stretching", "Eases everyday tension"],
  },
  {
    slug: "head-massage",
    category: "Wellness & Body Care",
    title: "Head Massage",
    shortDescription: "A focused massage to ease tension in the scalp, neck, and shoulders.",
    description:
      "Head massage in East Toronto for relaxation and wellness. Enjoy tailored non-RMT bodywork in calm, professional setting at Relief Plus Wellness. Book today.",
    duration: "30–45 min",
    priceFrom: 45,
    priceTiers: [
  { label: "30 min", price: 45 },
  { label: "45 min", price: 60 },
],
    image: "/images/gallary/image9.jpeg",
    benefits: ["Targets scalp, neck & shoulders", "Quick, focused session", "Supports stress relief"],
  },
  {
    slug: "foot-massage",
    category: "Wellness & Body Care",
    title: "Foot Massage",
    shortDescription: "A relaxing, focused massage to ease tension through the feet.",
    description:
      "A dedicated foot massage using targeted pressure to help ease tension and promote relaxation — a simple, effective way to unwind after time spent on your feet.",
    duration: "45–60 min",
    priceFrom: 80,
            priceTiers: [
  { label: "45 min", price: 80 },
  { label: "60 min", price: 100 },
],
    image: "/images/gallary/image12.jpg",
    benefits: ["Targeted pressure technique", "Quick relaxation session", "Great as an add-on treatment"],
  },
  {
    slug: "hot-stone-therapy",
    category: "Wellness & Body Care",
    title: "Hot Stone",
    shortDescription: "Warmed stones used to ease muscle tension and deepen relaxation.",
    description:
      "Hot Stone Therapy in East Toronto for relaxation and wellness. Enjoy tailored non-RMT massage in a quality setting at Relief Plus Wellness clinic. Book now.",
    duration: "60–90 min",
    priceFrom: 120,
            priceTiers: [
  { label: "60 min", price: 120 },
  { label: "90 min", price: 155 },
],
    image: "/images/gallary/image2.jpg",
    benefits: ["Warmed stones ease tension", "Deeply relaxing", "Often paired with massage"],
  },
// {
//   slug: "shiatsu-massage",
//   category: "Wellness & Body Care",
//   title: "Shiatsu Massage (Japanese Acupressure)",
//   shortDescription: "Traditional Japanese hands-on therapy using pressure-point techniques to promote relaxation and relieve muscle tension.",
//   description:
//     "Shiatsu Massage (Japanese Acupressure) is a traditional Japanese hands-on therapy that uses comfortable finger pressure, palm techniques, stretching, and rhythmic movements to promote relaxation, relieve muscle tension, and support overall well-being. Every session is personalized to your comfort and wellness goals.",
//   duration: "60 min – 90 min",
//   priceFrom: 100,
//   priceTiers: [
//     { label: "60 min", price: 100 },
//     { label: "90 min", price: 148 },
//   ],
//   image: "/images/services/ShiatsuMassage.png",
//   benefits: [
//     "Traditional Japanese pressure-point techniques",
//     "Helps relieve muscle tension and everyday stress",
//     "Promotes relaxation and overall well-being",
//     "Personalized treatment based on your needs",
//   ],
// },
// {
//   slug: "aromatherapy-massage",

//   category: "Wellness & Body Care",

//   title: "Aromatherapy Massage",

//   shortDescription:
//     "Aromatherapy Massage combines therapeutic massage techniques with carefully selected essential oils to promote relaxation, ease muscle tension, and create a calming sensory experience.",

//   description:
//     "Aromatherapy Massage combines therapeutic massage techniques with carefully selected essential oils to promote relaxation, ease muscle tension, and create a calming sensory experience. Each treatment is customized using professional-grade essential oils chosen to complement your wellness goals and preferences.",

//   duration: "60 min – 90 min",

//   priceFrom: 110,

//   priceTiers: [
//     {
//       label: "60 min",
//       price: 110,
//     },
//     {
//       label: "90 min",
//       price: 145,
//     },
//   ],

//   image: "/images/services/AromatherapyMassage.png",

//   benefits: [
//     "Premium essential oils selected for your session",
//     "Helps promote relaxation and reduce everyday stress",
//     "Relieves muscle tension and encourages deep relaxation",
//     "Personalized aromatherapy blend based on your preferences",
//   ],
// },
  
{
  slug: "signature-lymphatic-package",
  category: "Brazilian Lymphatic Drainage Packages",
  title: "Signature Lymphatic Package",
  shortDescription:
    "3 lymphatic drainage sessions with a complimentary 30-minute relaxation massage. (NON-RMT)",
  description:
    "Signature Brazilian Lymphatic Drainage package in East Toronto. Three tailored wellness sessions plus a complimentary relaxation massage. Book online today.",
  duration: "3 × 60 min",
  priceFrom: 390,
  image: "/images/services/signature-lymphatic-package.jpeg",
  benefits: [
    "3 Brazilian Lymphatic Drainage sessions",
    "Complimentary 30-minute relaxation massage",
    "Supports circulation",
  ],
},
{
  slug: "advanced-lymphatic-package",
  category: "Brazilian Lymphatic Drainage Packages",
  title: "Advanced Lymphatic Package",
  shortDescription:
    "4 lymphatic drainage sessions with a complimentary 45-minute relaxation massage. (NON-RMT)",
  description:
    "Advanced Brazilian Lymphatic Drainage package in East Toronto. Enjoy four personalized wellness sessions designed for relaxation and self-care. Book online.",
  duration: "4 × 60 min",
  priceFrom: 520,
  image: "/images/services/advanced-lymphatic-package.jpeg",
  benefits: [
    "4 Brazilian Lymphatic Drainage sessions",
    "Complimentary 45-minute relaxation massage",
    "Supports circulation",
  ],
},
{
  slug: "ultimate-lymphatic-package",
  category: "Brazilian Lymphatic Drainage Packages",
  title: "Ultimate Lymphatic Package",
  shortDescription:
    "5 lymphatic drainage sessions with a complimentary 60-minute relaxation massage. (NON-RMT)",
  description:
    "Ultimate Brazilian Lymphatic Drainage package in East Toronto. Five tailored wellness sessions plus one complimentary relaxation massage. Book online today.",
  duration: "5 × 60 min",
  priceFrom: 650,
  image: "/images/services/ultimate-lymphatic-package.jpeg",
  benefits: [
    "5 Brazilian Lymphatic Drainage sessions",
    "Complimentary 60-minute relaxation massage",
    "Promotes overall tissue health",
  ],
},
{
  slug: "premium-lymphatic-package",
  category: "Brazilian Lymphatic Drainage Packages",
  title: "Premium Lymphatic Package",
  shortDescription:
    "3 extended Brazilian Lymphatic Drainage sessions with a complimentary 40-minute relaxation massage. (NON-RMT)",
  description:
    "Enjoy three 90-minute Brazilian Lymphatic Drainage sessions designed to provide a personalized and relaxing wellness experience. The package also includes one complimentary 40-minute relaxation massage, added to one of the three scheduled sessions. Appointments are subject to availability. This package is intended for general wellness and relaxation. Treatments are tailored to individual needs and comfort. Non-RMT services are not eligible for insurance reimbursement. Services are provided within the practitioner's scope of practice. Individual experiences and results may vary.",
  duration: "3 × 90 min",
  priceFrom: 599,
  image: "/images/services/premium-lymphatic-package.jpeg",
  benefits: [
    "3 Brazilian Lymphatic Drainage sessions",
    "90 minutes per session",
    "Complimentary 40-minute relaxation massage",
    "Personalized treatment based on individual needs and comfort",
  ],
},
];

export const serviceCategories = Array.from(new Set(services.map((s) => s.category)));

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: string) {
  return services.filter((s) => s.category === category);
}