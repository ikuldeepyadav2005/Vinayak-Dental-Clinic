export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  treatment: string;
  review: string;
  verified: boolean;
  avatar: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "rev-1",
    name: "Vikram Rathore",
    location: "Pratap Nagar, Jaipur",
    rating: 5,
    date: "2 weeks ago",
    treatment: "Root Canal Treatment",
    review: "Very professional doctor and honest consultation. Dr. Ruchi Jain explained every step on the digital X-ray screen before starting the root canal. The procedure was completely painless!",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-2",
    name: "Pooja Sharma",
    location: "Kumbha Marg, Jaipur",
    rating: 5,
    date: "1 month ago",
    treatment: "Teeth Whitening & Scaling",
    review: "Clinic is very clean and treatment was painless. The staff is polite and hygiene standards are top-notch. My teeth look noticeably brighter right after 1 session of laser whitening.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-3",
    name: "Rajesh Meena",
    location: "Sanganer, Jaipur",
    rating: 5,
    date: "3 weeks ago",
    treatment: "Root Canal & Zirconia Crown",
    review: "Highly recommended for Root Canal Treatment. I was terrified of dental visits due to past bad experiences, but Vinayak Dental Clinic made me feel completely relaxed. No pain at all!",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-4",
    name: "Sneha Gupta",
    location: "Sector 11, Jaipur",
    rating: 5,
    date: "2 months ago",
    treatment: "Invisible Aligners",
    review: "Friendly staff and affordable prices. I started my clear aligner treatment here after comparing prices across Jaipur. Honest guidance with zero hidden charges.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-5",
    name: "Mahesh Agrawal",
    location: "Malviya Nagar, Jaipur",
    rating: 5,
    date: "3 months ago",
    treatment: "Dental Implant",
    review: "Got my molar implant done by Dr. Ruchi Jain. High precision digital guidance and smooth healing. Highly recommend Vinayak Dental Clinic to everyone looking for quality dental care.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-6",
    name: "Sunita Choudhary",
    location: "Pratap Nagar, Jaipur",
    rating: 5,
    date: "4 months ago",
    treatment: "Pediatric Dentistry",
    review: "Took my 6-year-old son for cavity treatment. The doctor handled him with so much love and patience. He didn't cry even once! Best kids dentist in Pratap Nagar.",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  }
];

export const reviewsSummary = {
  averageRating: 4.8,
  totalReviews: 80,
  breakdown: {
    fiveStar: 92,
    fourStar: 6,
    threeStar: 2,
    twoStar: 0,
    oneStar: 0
  }
};
