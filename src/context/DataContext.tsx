"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { clinicInfo, ClinicInfo } from "@/data/clinicData";
import { servicesData, ServiceItem } from "@/data/servicesData";
import { doctorsData, Doctor } from "@/data/doctorsData";
import { testimonialsData, Testimonial } from "@/data/testimonialsData";
import { smileCases, clinicPhotos, SmileCase, GalleryPhoto } from "@/data/galleryData";
import { pricingPackages, PricingPackage } from "@/data/pricingData";
import { blogsData, BlogPost } from "@/data/blogsData";
import { faqsData, FAQItem } from "@/data/faqsData";

export interface LeadItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  source: "Website Form" | "WhatsApp" | "Emergency Call";
  ip: string;
  createdAt: string;
  status: "New" | "Contacted" | "Confirmed" | "Cancelled";
  assignedDoctor?: string;
  notes?: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  folder: "Banners" | "Doctors" | "Gallery" | "Treatments" | "General";
  size: string;
  uploadedAt: string;
}

interface DataContextType {
  // Clinic & CMS Data
  clinic: ClinicInfo;
  services: ServiceItem[];
  doctors: Doctor[];
  testimonials: Testimonial[];
  smileGallery: SmileCase[];
  photosGallery: GalleryPhoto[];
  pricing: PricingPackage[];
  blogs: BlogPost[];
  faqs: FAQItem[];

  // Leads & Appointments
  leads: LeadItem[];
  addLead: (lead: Omit<LeadItem, "id" | "createdAt" | "status">) => void;
  updateLeadStatus: (id: string, status: LeadItem["status"], assignedDoctor?: string, notes?: string) => void;
  deleteLead: (id: string) => void;

  // Media Library
  media: MediaItem[];
  addMedia: (item: Omit<MediaItem, "id" | "uploadedAt">) => void;
  deleteMedia: (id: string) => void;

  // CMS Updaters
  updateClinicInfo: (info: Partial<ClinicInfo>) => void;
  updateService: (service: ServiceItem) => void;
  addService: (service: ServiceItem) => void;
  deleteService: (id: string) => void;
  updateDoctor: (doctor: Doctor) => void;
  updatePricing: (pkg: PricingPackage) => void;
  updateBlog: (blog: BlogPost) => void;
  addBlog: (blog: BlogPost) => void;
  deleteBlog: (id: string) => void;
  updateFaq: (faq: FAQItem) => void;
  addFaq: (faq: FAQItem) => void;
  deleteFaq: (id: string) => void;
  updateTestimonial: (testimonial: Testimonial) => void;
  addTestimonial: (testimonial: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const INITIAL_LEADS: LeadItem[] = [
  {
    id: "lead-101",
    name: "Rajesh Rathore",
    phone: "+91 98290 12345",
    email: "rajesh.r@gmail.com",
    treatment: "Root Canal Treatment (RCT)",
    preferredDate: "2026-07-26",
    preferredTime: "10:00 AM - 12:00 PM",
    message: "Severe pain in lower molar since 2 days.",
    source: "Website Form",
    ip: "103.24.120.45",
    createdAt: "2026-07-24 14:30",
    status: "New"
  },
  {
    id: "lead-102",
    name: "Sunita Sharma",
    phone: "+91 94140 88776",
    email: "sunita.sharma@yahoo.com",
    treatment: "Invisible Aligners",
    preferredDate: "2026-07-27",
    preferredTime: "4:00 PM - 8:00 PM",
    message: "Interested in 3D scan and price estimation for aligners.",
    source: "WhatsApp",
    ip: "103.24.120.88",
    createdAt: "2026-07-24 11:15",
    status: "Confirmed",
    assignedDoctor: "Dr. Ankit Sharma"
  },
  {
    id: "lead-103",
    name: "Manish Verma",
    phone: "+91 98765 11223",
    email: "m.verma@outlook.com",
    treatment: "Teeth Whitening",
    preferredDate: "2026-07-25",
    preferredTime: "12:00 PM - 4:00 PM",
    message: "Wedding in family next week, need instant whitening.",
    source: "Website Form",
    ip: "103.24.121.12",
    createdAt: "2026-07-23 18:40",
    status: "Contacted"
  }
];

const INITIAL_MEDIA: MediaItem[] = [
  { id: "m-1", name: "clinic_reception.jpg", url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800", folder: "Gallery", size: "1.2 MB", uploadedAt: "2026-07-20" },
  { id: "m-2", name: "dr_ruchi_jain.jpg", url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600", folder: "Doctors", size: "850 KB", uploadedAt: "2026-07-21" },
  { id: "m-3", name: "hero_family_smile.jpg", url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800", folder: "Banners", size: "2.1 MB", uploadedAt: "2026-07-22" }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clinic, setClinic] = useState<ClinicInfo>(clinicInfo);
  const [services, setServices] = useState<ServiceItem[]>(servicesData);
  const [doctors, setDoctors] = useState<Doctor[]>(doctorsData);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(testimonialsData);
  const [smileGallery, setSmileGallery] = useState<SmileCase[]>(smileCases);
  const [photosGallery, setPhotosGallery] = useState<GalleryPhoto[]>(clinicPhotos);
  const [pricing, setPricing] = useState<PricingPackage[]>(pricingPackages);
  const [blogs, setBlogs] = useState<BlogPost[]>(blogsData);
  const [faqs, setFaqs] = useState<FAQItem[]>(faqsData);
  const [leads, setLeads] = useState<LeadItem[]>(INITIAL_LEADS);
  const [media, setMedia] = useState<MediaItem[]>(INITIAL_MEDIA);

  // Load saved state from localStorage if present
  useEffect(() => {
    try {
      const savedClinic = localStorage.getItem("cms_clinic");
      if (savedClinic) setClinic(JSON.parse(savedClinic));

      const savedLeads = localStorage.getItem("cms_leads");
      if (savedLeads) setLeads(JSON.parse(savedLeads));

      const savedBlogs = localStorage.getItem("cms_blogs");
      if (savedBlogs) setBlogs(JSON.parse(savedBlogs));

      const savedServices = localStorage.getItem("cms_services");
      if (savedServices) setServices(JSON.parse(savedServices));
    } catch (e) {
      console.error("Failed to load local storage CMS state:", e);
    }
  }, []);

  // Save updaters
  const saveState = (key: string, val: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.error("Failed to persist state to local storage:", e);
    }
  };

  const addLead = (leadData: Omit<LeadItem, "id" | "createdAt" | "status">) => {
    const newLead: LeadItem = {
      ...leadData,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      status: "New"
    };
    const updated = [newLead, ...leads];
    setLeads(updated);
    saveState("cms_leads", updated);
  };

  const updateLeadStatus = (id: string, status: LeadItem["status"], assignedDoctor?: string, notes?: string) => {
    const updated = leads.map(l => l.id === id ? { ...l, status, assignedDoctor: assignedDoctor || l.assignedDoctor, notes: notes || l.notes } : l);
    setLeads(updated);
    saveState("cms_leads", updated);
  };

  const deleteLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    setLeads(updated);
    saveState("cms_leads", updated);
  };

  const addMedia = (item: Omit<MediaItem, "id" | "uploadedAt">) => {
    const newMedia: MediaItem = {
      ...item,
      id: `m-${Date.now()}`,
      uploadedAt: new Date().toISOString().split("T")[0]
    };
    setMedia([newMedia, ...media]);
  };

  const deleteMedia = (id: string) => {
    setMedia(media.filter(m => m.id !== id));
  };

  const updateClinicInfo = (info: Partial<ClinicInfo>) => {
    const updated = { ...clinic, ...info };
    setClinic(updated);
    saveState("cms_clinic", updated);
  };

  const updateService = (service: ServiceItem) => {
    const updated = services.map(s => s.id === service.id ? service : s);
    setServices(updated);
    saveState("cms_services", updated);
  };

  const addService = (service: ServiceItem) => {
    const updated = [...services, service];
    setServices(updated);
    saveState("cms_services", updated);
  };

  const deleteService = (id: string) => {
    const updated = services.filter(s => s.id !== id);
    setServices(updated);
    saveState("cms_services", updated);
  };

  const updateDoctor = (doctor: Doctor) => {
    setDoctors(doctors.map(d => d.id === doctor.id ? doctor : d));
  };

  const updatePricing = (pkg: PricingPackage) => {
    setPricing(pricing.map(p => p.id === pkg.id ? pkg : p));
  };

  const updateBlog = (blog: BlogPost) => {
    const updated = blogs.map(b => b.id === blog.id ? blog : b);
    setBlogs(updated);
    saveState("cms_blogs", updated);
  };

  const addBlog = (blog: BlogPost) => {
    const updated = [blog, ...blogs];
    setBlogs(updated);
    saveState("cms_blogs", updated);
  };

  const deleteBlog = (id: string) => {
    const updated = blogs.filter(b => b.id !== id);
    setBlogs(updated);
    saveState("cms_blogs", updated);
  };

  const updateFaq = (faq: FAQItem) => {
    setFaqs(faqs.map(f => f.id === faq.id ? faq : f));
  };

  const addFaq = (faq: FAQItem) => {
    setFaqs([...faqs, faq]);
  };

  const deleteFaq = (id: string) => {
    setFaqs(faqs.filter(f => f.id !== id));
  };

  const updateTestimonial = (testimonial: Testimonial) => {
    setTestimonials(testimonials.map(t => t.id === testimonial.id ? testimonial : t));
  };

  const addTestimonial = (testimonial: Testimonial) => {
    setTestimonials([testimonial, ...testimonials]);
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(testimonials.filter(t => t.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        clinic,
        services,
        doctors,
        testimonials,
        smileGallery,
        photosGallery,
        pricing,
        blogs,
        faqs,
        leads,
        addLead,
        updateLeadStatus,
        deleteLead,
        media,
        addMedia,
        deleteMedia,
        updateClinicInfo,
        updateService,
        addService,
        deleteService,
        updateDoctor,
        updatePricing,
        updateBlog,
        addBlog,
        deleteBlog,
        updateFaq,
        addFaq,
        deleteFaq,
        updateTestimonial,
        addTestimonial,
        deleteTestimonial
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
