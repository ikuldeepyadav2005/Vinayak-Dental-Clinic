export interface ServiceItem {
  id: string;
  title: string;
  category: "Preventive" | "Restorative" | "Cosmetic" | "Surgical" | "Orthodontic" | "Emergency";
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  startingPrice: string;
  duration: string;
  benefits: string[];
  procedureSteps: string[];
  popular?: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: "root-canal-treatment",
    title: "Root Canal Treatment (RCT)",
    category: "Restorative",
    shortDesc: "Painless single-sitting root canal treatment to save infected or severely damaged teeth using modern rotary systems.",
    fullDesc: "Our advanced Root Canal Treatment saves your natural tooth by removing infected pulp, thoroughly sterilizing the canal system, and sealing it with biocompatible materials. Performed under painless digital anesthesia.",
    iconName: "Activity",
    startingPrice: "₹2,499",
    duration: "45 - 60 Mins",
    popular: true,
    benefits: [
      "Immediate relief from severe tooth pain",
      "Saves your natural tooth structure",
      "Painless procedure under digital local anesthesia",
      "Single-sitting option available with micro-endodontics"
    ],
    procedureSteps: [
      "Digital X-Ray diagnosis & isolation",
      "Painless numbing & pulpal access creation",
      "Rotary cleaning and disinfection of root canals",
      "Thermoplastic gutta-percha filling & protective crown seal"
    ]
  },
  {
    id: "invisible-aligners",
    title: "Invisible Aligners",
    category: "Orthodontic",
    shortDesc: "Clear, comfortable, and virtually invisible custom aligners to straighten teeth without metal wires or brackets.",
    fullDesc: "Get your dream straight smile discreetly with custom 3D-designed clear aligners. Ideal for adults, teenagers, and professionals seeking invisible orthodontic correction.",
    iconName: "Sparkles",
    startingPrice: "₹39,999",
    duration: "6 - 14 Months",
    popular: true,
    benefits: [
      "100% transparent and virtually invisible",
      "Removable while eating, brushing, and flossing",
      "No food restrictions or wire cuts in gums",
      "3D digital preview of your final smile before starting"
    ],
    procedureSteps: [
      "3D intraoral digital scanner mapping",
      "Virtual treatment simulation approval",
      "Custom set of aligner trays delivery",
      "Periodic progress checkups every 6-8 weeks"
    ]
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    category: "Surgical",
    shortDesc: "Permanent, life-like tooth replacement solution anchored securely into your jawbone.",
    fullDesc: "Permanent dental implants look, feel, and function like natural teeth. Made of medical-grade titanium, they preserve facial structure and chewing efficiency for a lifetime.",
    iconName: "ShieldCheck",
    startingPrice: "₹18,500",
    duration: "Permanent",
    popular: true,
    benefits: [
      "Lifelong permanent replacement for missing teeth",
      "Restores 100% chewing capacity and speech clarity",
      "Prevents bone loss and facial collapse",
      "No damage to adjacent natural teeth"
    ],
    procedureSteps: [
      "3D CBCT digital bone density assessment",
      "Precision surgical implant placement",
      "Osseointegration healing period",
      "Custom ceramic crown attachment"
    ]
  },
  {
    id: "smile-designing",
    title: "Smile Designing & Cosmetic Dentistry",
    category: "Cosmetic",
    shortDesc: "Complete aesthetic transformation customized to your facial symmetry, lip line, and skin tone.",
    fullDesc: "Design your perfect Hollywood smile. Combining porcelain veneers, gum contouring, teeth whitening, and alignment to create a dazzling, confident smile.",
    iconName: "Smile",
    startingPrice: "₹14,999",
    duration: "2 - 3 Visits",
    popular: true,
    benefits: [
      "Tailored digital smile simulation",
      "Fixes gaps, chips, discoloration, and crooked teeth",
      "Stain-resistant ultra-thin porcelain veneers",
      "Dramatic boost in self-confidence"
    ],
    procedureSteps: [
      "Aesthetic consultation & digital photography",
      "Mockup smile trial inside your mouth",
      "Teeth preparation & veneer fabrication",
      "Permanent bonding and high-gloss polish"
    ]
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    category: "Cosmetic",
    shortDesc: "In-office LED laser teeth whitening treatment to brighten your smile up to 8 shades in 45 minutes.",
    fullDesc: "Safe, rapid, and enamel-friendly teeth whitening removes deep stubborn stains from coffee, tea, smoking, and aging, leaving your smile vibrant and fresh.",
    iconName: "Sun",
    startingPrice: "₹3,999",
    duration: "45 Mins",
    popular: true,
    benefits: [
      "Up to 8 shades whiter in just 1 visit",
      "Zero enamel harm with sensitivity shields",
      "Long-lasting stain protection treatment",
      "Instant transformation for weddings & events"
    ],
    procedureSteps: [
      "Surface cleaning & shade evaluation",
      "Gum protective barrier application",
      "Laser whitening gel application (3 cycles)",
      "Desensitizing serum application"
    ]
  },
  {
    id: "dental-cleaning-scaling",
    title: "Dental Cleaning & Scaling",
    category: "Preventive",
    shortDesc: "Ultrasonic scaling and polishing to remove plaque, calculus (tartar), and prevent bad breath and gum disease.",
    fullDesc: "Professional ultrasonic scaling removes hardened tartar deposits and deep bacterial plaque that regular brushing cannot reach. Keeps gums healthy and breath fresh.",
    iconName: "Zap",
    startingPrice: "₹799",
    duration: "30 - 45 Mins",
    popular: true,
    benefits: [
      "Prevents gum bleeding and Periodontitis",
      "Eliminates bad breath (halitosis)",
      "Stain removal from tea, coffee, and tobacco",
      "Smooth polished tooth surface against bacteria"
    ],
    procedureSteps: [
      "Full oral hygiene evaluation",
      "Ultrasonic calculus & plaque removal",
      "Subgingival deep cleaning if needed",
      "Fluoride paste micro-polishing"
    ]
  },
  {
    id: "braces",
    title: "Orthodontic Braces",
    category: "Orthodontic",
    shortDesc: "Metal and Ceramic tooth-colored braces for correcting misaligned teeth, gaps, and severe bite issues.",
    fullDesc: "Proven orthodontic technology for children and adults to align teeth, correct overbites, underbites, and overcrowding using high-grade metal or aesthetic ceramic brackets.",
    iconName: "Grid",
    startingPrice: "₹19,999",
    duration: "12 - 18 Months",
    benefits: [
      "Effective for complex bite and alignment corrections",
      "Choice of clear ceramic or metal brackets",
      "Improves chewing and facial symmetry",
      "Budget-friendly long-term orthodontic solution"
    ],
    procedureSteps: [
      "Orthodontic records & diagnostic cephalometrics",
      "Precision bracket placement on teeth",
      "Wire engagement & custom elastomeric ties",
      "Monthly tightening and adjustment sessions"
    ]
  },
  {
    id: "dental-checkup",
    title: "Comprehensive Dental Checkup",
    category: "Preventive",
    shortDesc: "Full oral health evaluation with digital intraoral camera inspection, oral cancer screening, and expert consultation.",
    fullDesc: "Prevent dental problems before they start. Includes full oral screening, intraoral photos, gum health check, bite analysis, and personalized treatment advisory.",
    iconName: "ClipboardCheck",
    startingPrice: "₹299",
    duration: "20 - 30 Mins",
    benefits: [
      "Early detection of silent cavities and gum disease",
      "Intraoral live camera tour of your teeth",
      "Oral cancer screening and hygiene score",
      "Customized preventative care plan"
    ],
    procedureSteps: [
      "Visual examination of teeth and gums",
      "Intraoral digital camera imaging",
      "Gum pocket depth assessment",
      "Doctor consultation & digital report delivery"
    ]
  },
  {
    id: "crowns-bridges",
    title: "Crowns & Bridges",
    category: "Restorative",
    shortDesc: "High-strength Ceramic, Zirconia, and PFM dental caps to restore broken teeth or bridge missing gaps.",
    fullDesc: "Custom CAD/CAM designed Zirconia and All-Ceramic crowns provide realistic translucency, extreme durability, and seamless blending with adjacent teeth.",
    iconName: "Award",
    startingPrice: "₹2,999",
    duration: "2 Visits",
    benefits: [
      "10 to 15 years warranty options available",
      "Metal-free Zirconia with natural translucency",
      "Restores full chewing pressure",
      "Precision CAD/CAM computer-milled fit"
    ],
    procedureSteps: [
      "Tooth preparation & digital impression",
      "Temporary shade matching & crown placement",
      "Computerized CAD/CAM Zirconia milling",
      "Permanent cementation & bite calibration"
    ]
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction",
    category: "Surgical",
    shortDesc: "Gentle and traumatic-free tooth removal for unsalvageable or severely damaged teeth.",
    fullDesc: "When a tooth cannot be saved due to severe decay or fracture, our gentle extraction protocol ensures minimal tissue disruption, quick healing, and complete comfort.",
    iconName: "Crosshair",
    startingPrice: "₹799",
    duration: "20 - 45 Mins",
    benefits: [
      "Atraumatic technique preserving surrounding jawbone",
      "100% painless local anesthesia procedure",
      "Prevents spreading infection to neighboring teeth",
      "Includes post-operative healing care kit"
    ],
    procedureSteps: [
      "Pre-extraction X-ray & medical evaluation",
      "Targeted painless nerve block anesthesia",
      "Gentle dislocation & tooth retrieval",
      "Hemostatic socket dressing & care guidance"
    ]
  },
  {
    id: "wisdom-tooth-removal",
    title: "Wisdom Tooth Removal (Impacted)",
    category: "Surgical",
    shortDesc: "Expert surgical removal of impacted, painful, or misaligned wisdom teeth by experienced surgeons.",
    fullDesc: "Impacted wisdom teeth can cause severe pain, swelling, and crowding. Our specialized surgical removal process is painless, fast, and ensures rapid recovery.",
    iconName: "AlertTriangle",
    startingPrice: "₹3,499",
    duration: "45 Mins",
    benefits: [
      "Relieves severe jaw stiffness, pain, and headaches",
      "Prevents damage to adjacent second molar teeth",
      "Performed under high-precision surgical isolation",
      "Faster healing with platelet-rich fibrin (PRF) options"
    ],
    procedureSteps: [
      "3D X-Ray / OPG nerve location mapping",
      "Local anesthesia administration",
      "Minimally invasive tissue access & tooth removal",
      "Dissolvable sutures & recovery protocol"
    ]
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric Dentistry (Kids Care)",
    category: "Preventive",
    shortDesc: "Gentle, friendly, and fun dental treatments specifically designed for infants, toddlers, and young children.",
    fullDesc: "Creating happy dental visits for your little ones! From cavity prevention and fluoride gels to child-friendly fillings and space maintainers in a relaxing environment.",
    iconName: "Heart",
    startingPrice: "₹499",
    duration: "30 Mins",
    benefits: [
      "Child-friendly compassionate dentists",
      "Fear-free environment with toys & rewards",
      "Pit and fissure sealants to block cavities",
      "Habit breaking appliances (thumb sucking, tongue thrusting)"
    ],
    procedureSteps: [
      "Fun child interaction & oral checkup",
      "Fluoride varnish application or sealant",
      "Painless micro-restoration if cavity exists",
      "Oral hygiene education for parents & child"
    ]
  },
  {
    id: "dental-filling",
    title: "Tooth-Colored Dental Fillings",
    category: "Restorative",
    shortDesc: "Composite tooth-colored restoration to repair cavities, chipped teeth, and worn surfaces seamlessly.",
    fullDesc: "Say goodbye to dark silver fillings! We use light-cured nano-hybrid composite materials that match your natural tooth shade perfectly for invisible repairs.",
    iconName: "CheckCircle",
    startingPrice: "₹699",
    duration: "30 Mins",
    benefits: [
      "Matches exact natural tooth color",
      "Bonds directly to tooth enamel for high strength",
      "Prevents cavity extension and sensitivity",
      "Completed in a single quick appointment"
    ],
    procedureSteps: [
      "Removal of decayed tooth tissue",
      "Etching and bonding primer application",
      "Shade-matched resin placement in layers",
      "UV light curing & final shaping polish"
    ]
  },
  {
    id: "dentures",
    title: "Complete & Partial Dentures",
    category: "Restorative",
    shortDesc: "Comfortable complete and flexible acrylic/BPS dentures for full mouth functional restoration.",
    fullDesc: "Restore your chewing power and clear speech with custom-crafted, natural-looking dentures. Available in High-Impact Acrylic, BPS, and Flexible materials.",
    iconName: "Layers",
    startingPrice: "₹8,999",
    duration: "3 - 4 Visits",
    benefits: [
      "Natural tooth shade and realistic gum texture",
      "Improved facial aesthetics and cheek support",
      "Lightweight, break-resistant options",
      "Custom fitted for maximum retention and stability"
    ],
    procedureSteps: [
      "Primary & secondary jaw impressions",
      "Bite registration & tooth shade selection",
      "Wax try-in for patient aesthetics verification",
      "Final denture delivery & post-delivery adjustments"
    ]
  },
  {
    id: "gum-treatment",
    title: "Gum Disease & Periodontal Treatment",
    category: "Restorative",
    shortDesc: "Deep flap surgery, laser gum therapy, and root planing to stop bleeding gums and mobile teeth.",
    fullDesc: "Advanced gum care to treat Gingivitis and Periodontitis. Protects jawbone loss, tightens loose teeth, and stops chronic gum bleeding and redness.",
    iconName: "Shield",
    startingPrice: "₹1,999",
    duration: "45 Mins",
    benefits: [
      "Stops gum bleeding, redness, and swelling",
      "Laser-assisted painless gum disinfection",
      "Saves loose teeth from falling out",
      "Restores firm gum attachment to roots"
    ],
    procedureSteps: [
      "Periodontal pocket depth chart measuring",
      "Deep subgingival scaling & root planing",
      "Laser pocket decontamination",
      "Antimicrobial gel irrigation"
    ]
  },
  {
    id: "digital-x-ray",
    title: "Digital Dental X-Ray (RVG)",
    category: "Preventive",
    shortDesc: "Instant, ultra-low radiation digital X-rays for precision diagnosis within seconds.",
    fullDesc: "Using cutting-edge Radiovisiography (RVG), we capture high-definition digital tooth scans with 90% less radiation exposure than conventional film X-rays.",
    iconName: "Cpu",
    startingPrice: "₹199",
    duration: "5 Mins",
    benefits: [
      "90% reduced radiation compared to traditional X-rays",
      "Instant high-definition image on monitor within 5 seconds",
      "Accurate detection of hidden cavities & bone level",
      "Eco-friendly zero chemical processing"
    ],
    procedureSteps: [
      "Placement of digital sensor inside mouth",
      "1-second micro-exposure trigger",
      "Instant enhancement on HD screen",
      "Included with digital consultation report"
    ]
  },
  {
    id: "emergency-dental-care",
    title: "Emergency Dental Care",
    category: "Emergency",
    shortDesc: "Immediate priority care for severe toothaches, broken teeth, trauma, and dental abscesses.",
    fullDesc: "We provide same-day urgent care for dental emergencies. Fast pain relief, trauma restoration, and infection control when you need it most.",
    iconName: "PhoneCall",
    startingPrice: "₹499",
    duration: "Immediate",
    popular: true,
    benefits: [
      "Same-day emergency appointment priority",
      "Instant relief from excruciating toothache",
      "Immediate management of broken or knocked-out teeth",
      "Direct phone access to emergency dentist"
    ],
    procedureSteps: [
      "Immediate triage & pain management",
      "Targeted digital diagnostic X-ray",
      "Emergency procedure (painless dressing / RCT / splinting)",
      "Antibiotic & painkiller prescription"
    ]
  },
  {
    id: "general-dentistry",
    title: "General & Family Dentistry",
    category: "Preventive",
    shortDesc: "Holistic oral healthcare tailored for all age groups from toddlers to senior citizens.",
    fullDesc: "Complete preventive, diagnostic, and restorative dental treatments designed to maintain lifelong oral wellness for every member of your family.",
    iconName: "Users",
    startingPrice: "₹299",
    duration: "Customized",
    benefits: [
      "Comprehensive care for toddlers, adults, and seniors",
      "Focus on long-term preventive oral health",
      "Gentle, stress-free clinical environment",
      "Family discount packages available"
    ],
    procedureSteps: [
      "Family oral assessment & history tracking",
      "Routine preventive maintenance plan",
      "Early cavity & bite intervention",
      "Scheduled bi-annual checkups"
    ]
  }
];
