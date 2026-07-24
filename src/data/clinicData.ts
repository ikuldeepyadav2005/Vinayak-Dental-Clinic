export interface ClinicInfo {
  name: string;
  nameHindi: string;
  tagline: string;
  address: {
    street: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    full: string;
  };
  phone: string;
  whatsapp: string;
  email: string;
  googleRating: number;
  totalReviews: number;
  workingHours: {
    weekdays: string;
    sunday: string;
  };
  googleMapEmbedUrl: string;
  googleMapDirectionsUrl: string;
}

export const clinicInfo: ClinicInfo = {
  name: "Vinayak Dental Clinic",
  nameHindi: "विनायक डेंटल क्लिनिक",
  tagline: "Healthy Smile Begins Here - Advanced Dental Care with Modern Technology in Jaipur",
  address: {
    street: "112/SP-22, Kumbha Marg",
    landmark: "Near Community Center, Sector 11",
    area: "Pratap Nagar, Sanganer",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302033",
    country: "India",
    full: "112/SP-22, Near Community Center, Kumbha Marg, Sector 11, Pratap Nagar, Sanganer, Jaipur, Rajasthan 302033"
  },
  phone: "+91 94143 44302",
  whatsapp: "919414344302",
  email: "contact@vinayakdentaljaipur.com",
  googleRating: 4.8,
  totalReviews: 80,
  workingHours: {
    weekdays: "Monday – Saturday: 9:00 AM – 8:00 PM",
    sunday: "Sunday: Closed (Emergency on Call)"
  },
  googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.842880015951!2d75.81156631504283!3d26.81308398317079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc90000000001%3A0x1234567890abcdef!2sKumbha%20Marg%2C%20Sector%2011%2C%20Pratap%20Nagar%2C%20Jaipur%2C%20Rajasthan%20302033!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  googleMapDirectionsUrl: "https://maps.google.com/?q=112/SP-22,+Near+Community+Center,+Kumbha+Marg,+Sector+11,+Pratap+Nagar,+Sanganer,+Jaipur,+Rajasthan+302033"
};
