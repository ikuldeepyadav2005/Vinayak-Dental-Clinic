import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: "#0284c7",
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  title: "Vinayak Dental Clinic (विनायक डेंटल क्लिनिक) - Best Dentist in Pratap Nagar, Jaipur",
  description: "Vinayak Dental Clinic offers advanced dental care with modern technology & experienced dentists in Pratap Nagar, Sanganer, Jaipur. Painless Root Canal, Invisible Aligners, Dental Implants, Teeth Whitening & Pediatric Care. ⭐ 4.8 Rating (80+ Reviews). Call +91 94143 44302.",
  keywords: [
    "Vinayak Dental Clinic",
    "विनायक डेंटल क्लिनिक",
    "Best Dentist in Pratap Nagar Jaipur",
    "Dental Clinic Kumbha Marg Jaipur",
    "Root Canal Treatment Jaipur",
    "Painless RCT Jaipur",
    "Invisible Aligners Jaipur",
    "Dental Implants Sanganer",
    "Dr Ruchi Jain Dental Surgeon",
    "Teeth Whitening Pratap Nagar",
    "Pediatric Dentist Jaipur",
    "Dental Checkup Jaipur"
  ],
  authors: [{ name: "Dr. Ruchi Jain", url: "https://vinayakdentaljaipur.com" }],
  creator: "Vinayak Dental Clinic",
  publisher: "Vinayak Dental Clinic",
  metadataBase: new URL("https://vinayakdentaljaipur.com"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Vinayak Dental Clinic - Advanced Dental Care in Pratap Nagar, Jaipur",
    description: "Experienced Dentists, Painless Treatments, Modern Equipment & Transparent Pricing in Jaipur. Book your consultation today!",
    url: "https://vinayakdentaljaipur.com",
    siteName: "Vinayak Dental Clinic",
    images: [
      {
        url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Vinayak Dental Clinic Jaipur"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinayak Dental Clinic - Best Dentist in Pratap Nagar, Jaipur",
    description: "Painless Root Canal, Clear Aligners, Implants & Whitening in Jaipur. Call +91 94143 44302.",
    images: ["https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-sans antialiased min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
