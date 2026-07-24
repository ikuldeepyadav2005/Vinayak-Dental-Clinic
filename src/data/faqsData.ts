export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Root Canal" | "Aligners & Braces" | "Implants" | "Emergency & Hygiene";
}

export const faqsData: FAQItem[] = [
  {
    id: "faq-1",
    question: "Is Root Canal Treatment (RCT) painful at Vinayak Dental Clinic?",
    answer: "No, Root Canal Treatment at Vinayak Dental Clinic is completely painless. We use advanced computer-controlled local anesthesia and rotary endodontic instruments. Most of our patients report feeling no discomfort during or after the procedure.",
    category: "Root Canal"
  },
  {
    id: "faq-2",
    question: "Where is Vinayak Dental Clinic located in Jaipur?",
    answer: "We are conveniently located at 112/SP-22, Near Community Center, Kumbha Marg, Sector 11, Pratap Nagar, Sanganer, Jaipur, Rajasthan 302033. Landmark: Near Sector 11 Community Center.",
    category: "General"
  },
  {
    id: "faq-3",
    question: "What are the clinic working hours?",
    answer: "Our clinic is open Monday through Saturday from 9:00 AM to 8:00 PM. On Sundays, we are closed for routine consultations but remain available for Emergency Dental Care on call.",
    category: "General"
  },
  {
    id: "faq-4",
    question: "How much does a Root Canal Treatment cost in Jaipur?",
    answer: "At Vinayak Dental Clinic, Root Canal Treatment starts from ₹2,499 depending on the complexity of the tooth canal structure and whether single-sitting rotary treatment is chosen.",
    category: "Root Canal"
  },
  {
    id: "faq-5",
    question: "Are Invisible Aligners better than conventional metal braces?",
    answer: "Clear Aligners offer major advantages: they are 100% transparent, removable while eating and brushing, and don't cause wire cuts inside your mouth. Metal braces, however, are very budget-friendly and effective for complex bite issues.",
    category: "Aligners & Braces"
  },
  {
    id: "faq-6",
    question: "How long do Dental Implants last?",
    answer: "With proper oral hygiene and routine bi-annual checkups, high-quality Titanium Dental Implants can last a lifetime. They integrate permanently into your jawbone like natural roots.",
    category: "Implants"
  },
  {
    id: "faq-7",
    question: "Do you offer emergency dental treatment?",
    answer: "Yes! We offer same-day priority emergency treatment for severe toothaches, chipped or knocked-out teeth, jaw trauma, and swelling. Call our emergency hotline +91 94143 44302 immediately.",
    category: "Emergency & Hygiene"
  },
  {
    id: "faq-8",
    question: "How often should I get my teeth professionally cleaned?",
    answer: "Dental associations recommend professional ultrasonic scaling and polishing every 6 months to remove hardened tartar, prevent bleeding gums, and maintain fresh breath.",
    category: "Emergency & Hygiene"
  },
  {
    id: "faq-9",
    question: "Does teeth whitening damage tooth enamel?",
    answer: "No, our in-office laser teeth whitening uses dental-grade gels designed to lift organic stains without affecting your tooth structure or enamel density. We also apply an anti-sensitivity serum after treatment.",
    category: "General"
  },
  {
    id: "faq-10",
    question: "Can I book an appointment online or via WhatsApp?",
    answer: "Yes! You can book an appointment directly through our website booking form or by tapping the floating WhatsApp icon to chat with our clinic receptionist instantly.",
    category: "General"
  },
  {
    id: "faq-11",
    question: "What qualifications does Dr. Ruchi Jain hold?",
    answer: "Dr. Ruchi Jain is a Chief Dental Surgeon and Endodontist with B.D.S. and M.D.S. degrees and over 12+ years of clinical experience in root canals, cosmetic dentistry, and dental implants.",
    category: "General"
  },
  {
    id: "faq-12",
    question: "At what age should a child first visit the dentist?",
    answer: "A child should have their first dental checkup by their first birthday or within 6 months of their first milk tooth erupting. Early visits build trust and prevent childhood tooth decay.",
    category: "General"
  },
  {
    id: "faq-13",
    question: "What is the difference between Zirconia and PFM Crowns?",
    answer: "Zirconia crowns are 100% metal-free, translucent, extremely strong, and cannot leave dark metal lines at the gumline. PFM (Porcelain Fused to Metal) crowns have an inner metal alloy base under porcelain.",
    category: "Root Canal"
  },
  {
    id: "faq-14",
    question: "What payment options are accepted at the clinic?",
    answer: "We accept all payment modes including Cash, UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and zero-interest EMI options for major aligner and implant packages.",
    category: "General"
  },
  {
    id: "faq-15",
    question: "How do you ensure sterilization and infection control?",
    answer: "We follow strict international Class-B vacuum autoclave sterilization protocols. All handpieces, mirrors, and instruments are pouch-sealed and opened right in front of the patient.",
    category: "Emergency & Hygiene"
  }
];
