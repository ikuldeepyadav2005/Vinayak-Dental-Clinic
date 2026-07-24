export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  popular?: boolean;
  tagline: string;
  features: string[];
  category: "General" | "Root Canal" | "Cosmetic" | "Aligners & Braces" | "Implants";
}

export const pricingPackages: PricingPackage[] = [
  {
    id: "pkg-scaling",
    name: "Dental Cleaning & Polishing",
    price: "₹799",
    originalPrice: "₹1,200",
    popular: false,
    tagline: "Preventive scaling & stain removal for healthy gums",
    features: [
      "Ultrasonic full mouth scaling",
      "Stain removal & polish",
      "Digital X-ray assessment (if needed)",
      "Free oral hygiene kit consultation"
    ],
    category: "General"
  },
  {
    id: "pkg-rct",
    name: "Root Canal Treatment (RCT)",
    price: "₹2,499",
    originalPrice: "₹3,500",
    popular: true,
    tagline: "Painless single-sitting rotary root canal procedure",
    features: [
      "Rotary micro-endodontic RCT",
      "Painless digital local anesthesia",
      "Digital X-ray post-fill verification",
      "3-Month follow-up guarantee"
    ],
    category: "Root Canal"
  },
  {
    id: "pkg-whitening",
    name: "In-Office Laser Whitening",
    price: "₹3,999",
    originalPrice: "₹6,000",
    popular: false,
    tagline: "Instant 8 shades lighter bright smile makeover",
    features: [
      "45-Minute triple cycle LED laser session",
      "Zero enamel damage gel formulation",
      "Gum protector barrier application",
      "Post-whitening anti-sensitivity serum"
    ],
    category: "Cosmetic"
  },
  {
    id: "pkg-braces",
    name: "Orthodontic Metal Braces",
    price: "₹19,999",
    originalPrice: "₹25,000",
    popular: false,
    tagline: "Complete alignment package for teeth & bite correction",
    features: [
      "High grade stainless steel brackets",
      "Includes initial orthodontic diagnostic records",
      "Flexible monthly installment options",
      "Free retainer set post-treatment"
    ],
    category: "Aligners & Braces"
  },
  {
    id: "pkg-aligners",
    name: "Clear Invisible Aligners",
    price: "₹39,999",
    originalPrice: "₹55,000",
    popular: true,
    tagline: "Virtually invisible removable teeth straightening trays",
    features: [
      "3D Intraoral digital scan & treatment simulation",
      "Full set of custom transparent aligner trays",
      "Zero food restrictions during treatment",
      "Bi-monthly doctor progress evaluations"
    ],
    category: "Aligners & Braces"
  },
  {
    id: "pkg-implant",
    name: "Titanium Dental Implant",
    price: "₹18,500",
    originalPrice: "₹24,000",
    popular: true,
    tagline: "Permanent tooth replacement with natural chewing power",
    features: [
      "Medical-grade Titanium implant post",
      "Precision guided surgical placement",
      "Includes shade-matched ceramic/zirconia crown",
      "Lifetime structural warranty"
    ],
    category: "Implants"
  }
];
