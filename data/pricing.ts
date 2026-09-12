import type { PricingTier } from "@/types";

export const pricingTiers = [
  {
    category: "Osteopathic Therapy",
    items: [
      { name: "Initial Assessment Membership", price: 160, unit: "45 min" },
      { name: "Treatment Follow-Up Membership", price: 0, unit: "30 min" },
      { name: "Osteopathy Initial Treatment", price: 125, unit: "45 min" },
      { name: "Osteopathy Extended Follow-Up", price: 110, unit: "40 min" },
      { name: "Osteopathy Follow-Up", price: 90, unit: "30 min" },
    ],
  },
  {
    category: "Acupuncture & TCM",
    items: [
      {
        name: "Free 15-Min Acupuncture Consult (In-Person)",
        price: 0,
        unit: "15 min",
      },
      { name: "Initial Assessment Acupuncture", price: 148, unit: "80 min" },
      { name: "Acupuncture – Follow Up", price: 120, unit: "60 min" },
      { name: "Tuina Massage + Guasha ", price: 135, unit: "60 min" },
      { name: "Tuina Massage + Guasha ", price: 220, unit: "90 min" },
      { name: "Cosmetic Acupuncture – Initial", price: 160, unit: "60 min" },
      { name: "Cosmetic Acupuncture – Follow Up", price: 135, unit: "45 min" },
    ],
  },
  {
    category: "Cupping & Hijama",
    items: [
      { name: "Facial Cupping – Initial", price: 148, unit: "60 min" },
      { name: "Facial Cupping – Follow Up", price: 125, unit: "45 min" },
      {
        name: "Therapeutic Cupping (Fire & Moving Techniques)",
        price: 130,
        unit: "60 min",
      },
      { name: "Hijama (Wet Cupping)", price: 130, unit: "45 min" },
    ],
  },
  {
    category: "Massage ( Non RMT )",
    items: [
      {
        name: "Thai Oil Massage (Relaxation or Deep Pressure)",
        price: 100,
        unit: "60 min",
      },
      {
        name: "Thai Oil Massage (Relaxation or Deep Pressure)",
        price: 148,
        unit: "90 min",
      },

      { name: "Hot Stone Massage", price: 120, unit: "60 min" },
      { name: "Hot Stone Massage", price: 155, unit: "90 min" },

      {
        name: "Shiatsu massage ( Japanese Acupressure )",
        price: 100,
        unit: "60 min",
      },
      {
        name: "Shiatsu massage ( Japanese Acupressure )",
        price: 148,
        unit: "90 min",
      },

      { name: "Head Massage", price: 45, unit: "30 min" },
      { name: "Head Massage", price: 60, unit: "45 min" },

      { name: "Foot Massage", price: 80, unit: "45 min" },
      { name: "Foot Massage", price: 100, unit: "60 min" },

      { name: "Herbal Compress Ball", price: 110, unit: "75 min" },
      { name: "Herbal Compress Ball", price: 145, unit: "105 min" },

      { name: "Aromatherapy", price: 110, unit: "60 min" },
      { name: "Aromatherapy", price: 145, unit: "90 min" },

      {
        name: "Brazilian Lymphatic Drainage Full Body",
        price: 148,
        unit: "60 min",
      },
      {
        name: "Brazilian Lymphatic Drainage Full Body",
        price: 220,
        unit: "90 min",
      },

      {
        name: "Brazilian Lymphatic Drainage – Full Legs",
        price: 80,
        unit: "30 min",
      },
    ],
  },
  // NEW: Brazilian Lymphatic Drainage Packages
  {
    category: "Brazilian Lymphatic Drainage Packages",
    items: [
      {
        name: "Signature Lymphatic Package (3 Sessions)",
        // savePrice: "save $54",
        price: 390,
        unit: "3 save $54 x 60 min",
        description:
          "Includes 1 complimentary 30-min relaxation massage. Most popular!",
      },
      {
        name: "Advanced Lymphatic Package (4 Sessions)",
        // savePrice: "save $72",
        price: 520,
        unit: "4 save $72 x 60 min",
        description:
          "Includes 1 complimentary 45-min relaxation massage. Best value!",
      },
      {
        name: "Ultimate Lymphatic Package (5 Sessions)",
        // savePrice: "save $90",
        price: 650,
        unit: "5 save $90 x 60 min",
        description:
          "Includes 1 complimentary 60-min relaxation massage. Full experience!",
      },
      {
        name: "Premium Lymphatic Package (3 Sessions) ",
        // savePrice: "save $61",
        price: 599,
        unit: "3 x save $61  90 min",
        description:
          "Includes 1 complimentary 90-min relaxation massage. Full experience!",
      },
    ],
  },
];
