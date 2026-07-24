export interface SmileCase {
  id: string;
  title: string;
  treatment: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Interior" | "Treatment Room" | "Reception" | "Equipment" | "Doctors" | "Patients";
  imageUrl: string;
  description: string;
}

export const smileCases: SmileCase[] = [
  {
    id: "case-1",
    title: "Complete Smile Makeover & Veneers",
    treatment: "Porcelain Veneers & Alignment",
    duration: "2 Weeks",
    beforeImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    afterImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    description: "Corrected severely stained, uneven front teeth using custom ultra-thin porcelain veneers to restore full facial symmetry."
  },
  {
    id: "case-2",
    title: "Teeth Whitening Transformation",
    treatment: "In-Office Laser Whitening",
    duration: "45 Minutes",
    beforeImage: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=800",
    afterImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    description: "Removed heavy tea and coffee discoloration in a single sitting, achieving 7 shades lighter bright white teeth."
  },
  {
    id: "case-3",
    title: "Invisible Aligners Gap Closure",
    treatment: "Clear Aligners",
    duration: "8 Months",
    beforeImage: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&q=80&w=800",
    afterImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    description: "Closed prominent midline gaps in upper arch without metal brackets using customized 3D invisible aligners."
  },
  {
    id: "case-4",
    title: "Single Tooth Dental Implant & Crown",
    treatment: "Titanium Implant + Zirconia Crown",
    duration: "3 Months",
    beforeImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    afterImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    description: "Replaced fractured upper lateral incisor with a bone-integrated titanium implant and translucent zirconia crown."
  }
];

export const clinicPhotos: GalleryPhoto[] = [
  {
    id: "img-1",
    title: "Modern Glassmorphic Reception",
    category: "Reception",
    imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    description: "Welcoming, air-conditioned reception lounge designed for maximum patient relaxation and comfort."
  },
  {
    id: "img-2",
    title: "Advanced Dental Treatment Suite",
    category: "Treatment Room",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    description: "State-of-the-art ergonomic dental chair equipped with overhead digital monitor and intraoral camera."
  },
  {
    id: "img-3",
    title: "Digital RVG & Low Radiation X-Ray Unit",
    category: "Equipment",
    imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=800",
    description: "Cutting-edge high resolution digital radiography providing instant diagnostic clarity."
  },
  {
    id: "img-4",
    title: "Autoclave Sterilization Station",
    category: "Equipment",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    description: "Class-B vacuum autoclave sterilizers guaranteeing 100% infection-free pouch-sealed instruments."
  },
  {
    id: "img-5",
    title: "Dr. Ruchi Jain Consultation Room",
    category: "Doctors",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    description: "Private, hygienic consultation studio for personalized patient treatment planning."
  },
  {
    id: "img-6",
    title: "Relaxing Patient Waiting Lounge",
    category: "Interior",
    imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
    description: "Spacious seating with filtered air purifiers, ambient lighting, and complimentary Wi-Fi."
  },
  {
    id: "img-7",
    title: "Pediatric Friendly Treatment Corner",
    category: "Patients",
    imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    description: "Interactive corner equipped to make pediatric dental care fun, colorful, and completely fear-free."
  },
  {
    id: "img-8",
    title: "Rotary Endodontic & Laser Suite",
    category: "Equipment",
    imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    description: "Precision motorized apex locators and laser units for painless root canal therapy."
  }
];
