import React from "react";
import { clinicInfo } from "@/data/clinicData";
import { faqsData } from "@/data/faqsData";

export default function SchemaOrg() {
  const dentistSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": clinicInfo.name,
    "alternateName": clinicInfo.nameHindi,
    "image": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    "@id": "https://vinayakdentaljaipur.com/#clinic",
    "url": "https://vinayakdentaljaipur.com",
    "telephone": clinicInfo.phone,
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": clinicInfo.address.street + ", " + clinicInfo.address.landmark,
      "addressLocality": clinicInfo.address.city,
      "addressRegion": clinicInfo.address.state,
      "postalCode": clinicInfo.address.pincode,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 26.813084,
      "longitude": 75.811566
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "20:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": clinicInfo.googleRating,
      "reviewCount": clinicInfo.totalReviews,
      "bestRating": "5",
      "worstRating": "1"
    },
    "sameAs": [
      "https://facebook.com",
      "https://instagram.com",
      clinicInfo.googleMapDirectionsUrl
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqsData.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://vinayakdentaljaipur.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Treatments",
        "item": "https://vinayakdentaljaipur.com/#treatments"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Contact",
        "item": "https://vinayakdentaljaipur.com/#contact"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
