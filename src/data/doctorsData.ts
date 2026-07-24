export interface Doctor {
  id: string;
  name: string;
  title: string;
  role: string;
  experience: string;
  education: string;
  specialization: string[];
  bio: string;
  image: string;
  registrationNo: string;
  socials: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
  };
  keyAchievements: string[];
}

export const doctorsData: Doctor[] = [
  {
    id: "dr-ruchi-jain",
    name: "Dr. Ruchi Jain",
    title: "Chief Dental Surgeon & Endodontist",
    role: "Lead Dentist & Director",
    experience: "12+ Years Experience",
    education: "B.D.S., M.D.S. (Endodontics & Restorative Dentistry)",
    specialization: [
      "Microscopic Root Canal Treatment",
      "Cosmetic Smile Designing",
      "Single-Sitting RCT",
      "Full Mouth Rehabilitation",
      "Laser Dentistry"
    ],
    bio: "Dr. Ruchi Jain is a highly acclaimed Dental Surgeon in Jaipur with over 12 years of clinical excellence. She specializes in painless root canal treatments, aesthetic smile re-designing, and microscopic dentistry with a strong emphasis on patient comfort, hygiene, and ethical consultation.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    registrationNo: "RDC-14892/2012",
    socials: {
      linkedin: "https://linkedin.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    },
    keyAchievements: [
      "Over 8,000+ successful Root Canal Treatments performed",
      "Member of Indian Endodontic Society (IES)",
      "Certified Invisalign & Clear Aligner Specialist",
      "Awarded Best Patient-Centric Dentist Jaipur 2023"
    ]
  },
  {
    id: "dr-ankit-sharma",
    name: "Dr. Ankit Sharma",
    title: "Consultant Orthodontist & Aligner Specialist",
    role: "Senior Orthodontist",
    experience: "10+ Years Experience",
    education: "B.D.S., M.D.S. (Orthodontics & Dentofacial Orthopedics)",
    specialization: [
      "Clear Aligners (Invisalign)",
      "Ceramic & Metal Braces",
      "Surgical Orthodontics",
      "Child Interceptive Orthodontics"
    ],
    bio: "Dr. Ankit Sharma is a master in correcting teeth alignment and jaw irregularities. Having transformed over 3,000 smiles with clear aligners and modern braces, he ensures optimal aesthetics and functional harmony.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    registrationNo: "RDC-16204/2014",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    },
    keyAchievements: [
      "Platinum Invisalign Certified Provider",
      "Treated 3,000+ Orthodontic Cases",
      "Speaker at National Orthodontic Conferences"
    ]
  },
  {
    id: "dr-neha-verma",
    name: "Dr. Neha Verma",
    title: "Pediatric Dentist & Implantologist",
    role: "Consultant Specialist",
    experience: "8+ Years Experience",
    education: "B.D.S., M.D.S. (Pedodontics & Implantology)",
    specialization: [
      "Child Dental Care & Preventive Dentistry",
      "Dental Implants & Bone Grafting",
      "Nitrous Oxide Conscious Sedation",
      "Crowns & Flexible Dentures"
    ],
    bio: "Dr. Neha Verma brings warmth and gentleness to every child's visit. Her specialized training in pediatric behavior management ensures a zero-fear, comfortable experience for children and seniors alike.",
    image: "https://images.unsplash.com/photo-1594824813566-78a93272d37c?auto=format&fit=crop&q=80&w=600",
    registrationNo: "RDC-18311/2016",
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    },
    keyAchievements: [
      "Specialist in Fear-Free Child Dental Care",
      "Completed 1,000+ Dental Implant Placements",
      "Active Member of Indian Society of Pedodontics"
    ]
  }
];
