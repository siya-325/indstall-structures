"use client";

import { useState } from "react";
import MotionWrapper from "@/components/motion/MotionWrapper";

const officeAddresses = [
  {
    city: "AHMEDABAD",
    title: "Corporate Office",
    details:
      "404-405, Sankalp Square-3A, Sindhu Bhavan Road, Near Taj Sky Line, Ahmedabad - 380059, Gujarat",
  },
  {
    city: "HYDERABAD",
    title: "Hyderabad Office",
    details:
      "SAI SUDHA SADHAN, 4th Floor, Plot no 15/1, Sector-3, HUDA Techno ENCLAVE, Madhapur, Hyderabad 500081.",
  },
  {
    city: "DELHI NCR",
    title: "Delhi Office",
    details: "B-1401, Sector-62, Gurgaon, 122101",
  },
  {
    city: "CHANDIGARH",
    title: "Chandigarh Office",
    details: "602, Kamdhenu Homz, Dhakoli, Zirakpur, Punjab",
  },
];

function SocialMediaIcons() {
  return (
    <div className="flex items-center space-x-3.5">
      <a
        href="https://www.linkedin.com/company/indstaal/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="w-10 h-10 rounded-full border border-[#292C2D]/20 bg-white text-[#292C2D] flex items-center justify-center hover:bg-[#292C2D] hover:text-white hover:border-[#292C2D] transition-all duration-300 shadow-2xs"
      >
        <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      </a>

      <a
        href="https://www.instagram.com/indstaal/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="w-10 h-10 rounded-full border border-[#292C2D]/20 bg-white text-[#292C2D] flex items-center justify-center hover:bg-[#292C2D] hover:text-white hover:border-[#292C2D] transition-all duration-300 shadow-2xs"
      >
        <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      </a>

      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="w-10 h-10 rounded-full border border-[#292C2D]/20 bg-white text-[#292C2D] flex items-center justify-center hover:bg-[#292C2D] hover:text-white hover:border-[#292C2D] transition-all duration-300 shadow-2xs"
      >
        <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      </a>
    </div>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "PEB Building",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission handling
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "PEB Building",
        message: "",
      });
    }, 800);
  };

  return (
    <section className="w-full bg-white text-[#292C2D]">
      {/* 1. MAIN CONTACT CTA SECTION */}
      <div className="py-12 sm:py-16 laptop:py-20 px-6 sm:px-8 laptop:px-12">
        <MotionWrapper className="max-w-8xl mx-auto w-full" direction="up">
          <div className="grid grid-cols-1 laptop:grid-cols-12 gap-10 laptop:gap-14 items-start">
            {/* LEFT COLUMN: BRAND NARRATIVE & CONTACT CHANNELS (5 out of 12 cols) */}
            <div className="laptop:col-span-5 laptop:pr-6 desktop:pr-8 space-y-8 pt-2">
              {/* Title */}
              <h1 className="text-3xl sm:text-4xl laptop:text-5xl font-light text-[#292C2D] tracking-tight leading-tight font-sans uppercase">
                HAPPY TO ANSWER ALL YOUR QUESTIONS.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg font-light text-[#414141] leading-relaxed font-sans">
                Call or message us today for your Pre-Engineered Building (PEB) requirements, heavy structural steel fabrication quotes, or technical engineering consultations.
              </p>

              {/* Integrated Contact Channels Container (Email & Phone ADJACENT on tablet / sm screens) */}
              <div className="bg-[#F7F7F5] border border-[#292C2D]/12 rounded-2xl p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-2 laptop:grid-cols-1 gap-6 sm:gap-8 items-start">
                {/* Email Channel */}
                <div className="flex items-center space-x-4 group">
                  <div className="w-11 h-11 rounded-full border border-[#292C2D]/20 bg-white text-[#292C2D] flex items-center justify-center shrink-0 group-hover:bg-[#292C2D] group-hover:text-white group-hover:border-[#292C2D] transition-all duration-300 shadow-2xs">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#414141] font-bold block">
                      EMAIL INQUIRIES
                    </span>
                    <a
                      href="mailto:info@indstaal.com"
                      className="font-sans text-lg sm:text-xl font-medium text-[#292C2D] hover:underline block truncate"
                    >
                      info@indstaal.com
                    </a>
                  </div>
                </div>

                {/* Phone Channel */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-11 h-11 rounded-full border border-[#292C2D]/20 bg-white text-[#292C2D] flex items-center justify-center shrink-0 group-hover:bg-[#292C2D] group-hover:text-white group-hover:border-[#292C2D] transition-all duration-300 shadow-2xs mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#414141] font-bold block">
                      PHONE DIRECT
                    </span>
                    <div className="space-y-0.5 font-sans text-lg sm:text-xl font-medium text-[#292C2D]">
                      <a href="tel:+918181006644" className="block hover:underline">
                        +91 81810 06644
                      </a>
                      <a href="tel:+919408006644" className="block hover:underline">
                        +91 94080 06644
                      </a>
                    </div>
                  </div>
                </div>

                {/* DESKTOP ONLY: Social Media Icons inside Card */}
                <div className="hidden laptop:block col-span-full pt-2">
                  <div className="h-px bg-[#292C2D]/10 w-full mb-5" />
                  <div className="space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#414141] font-bold block">
                      FOLLOW OUR JOURNEY
                    </span>
                    <SocialMediaIcons />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: IN-FOCUS CONTACT FORM & MOBILE/TAB SOCIAL ICONS (7 out of 12 cols) */}
            <div className="laptop:col-span-7 space-y-6">
              <div className="bg-[#F7F7F5] border border-[#292C2D]/15 rounded-2xl p-8 sm:p-10 shadow-sm space-y-6">
                <div className="space-y-2 border-b border-[#292C2D]/10 pb-5">
                  <h2 className="font-sans text-2xl sm:text-3xl font-light text-[#292C2D] tracking-tight uppercase">
                    SEND US A MESSAGE
                  </h2>
                  <p className="font-sans text-sm text-[#414141] font-light">
                    Fill out the inquiry details below and our engineering team will evaluate your requirements and get back to you.
                  </p>
                </div>

                {submittedSuccess ? (
                  <div className="py-16 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-[#292C2D] text-white flex items-center justify-center mx-auto text-2xl font-bold">
                      ✓
                    </div>
                    <h3 className="text-2xl font-light text-[#292C2D]">Message Sent Successfully!</h3>
                    <p className="text-base font-light text-[#414141] max-w-sm mx-auto">
                      Thank you for contacting INDSTAAL. Our engineering team will review your project details and reply within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmittedSuccess(false)}
                      className="px-8 py-3 bg-[#292C2D] text-white font-mono text-xs uppercase tracking-wider rounded-xl font-semibold"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#292C2D] font-semibold">
                        FULL NAME *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full bg-white border border-[#292C2D]/20 rounded-xl px-5 py-3.5 text-sm sm:text-base font-sans text-[#292C2D] focus:outline-none focus:border-[#292C2D] focus:ring-1 focus:ring-[#292C2D] transition-all placeholder:text-[#414141]/40"
                      />
                    </div>

                    {/* Email & Phone Split */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="block font-mono text-xs uppercase tracking-wider text-[#292C2D] font-semibold">
                          EMAIL ADDRESS *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className="w-full bg-white border border-[#292C2D]/20 rounded-xl px-5 py-3.5 text-sm sm:text-base font-sans text-[#292C2D] focus:outline-none focus:border-[#292C2D] focus:ring-1 focus:ring-[#292C2D] transition-all placeholder:text-[#414141]/40"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-mono text-xs uppercase tracking-wider text-[#292C2D] font-semibold">
                          PHONE NUMBER *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full bg-white border border-[#292C2D]/20 rounded-xl px-5 py-3.5 text-sm sm:text-base font-sans text-[#292C2D] focus:outline-none focus:border-[#292C2D] focus:ring-1 focus:ring-[#292C2D] transition-all placeholder:text-[#414141]/40"
                        />
                      </div>
                    </div>

                    {/* Subject / Interest */}
                    <div className="space-y-1.5">
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#292C2D] font-semibold">
                        PROJECT TYPE / INQUIRY
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-white border border-[#292C2D]/20 rounded-xl px-5 py-3.5 text-sm sm:text-base font-sans text-[#292C2D] focus:outline-none focus:border-[#292C2D] focus:ring-1 focus:ring-[#292C2D] transition-all"
                      >
                        <option value="PEB Building">Pre-Engineered Building (PEB)</option>
                        <option value="Steel Fabrication">Structural Steel Fabrication</option>
                        <option value="Steel Girder">Heavy Steel Girder</option>
                        <option value="RDSO Vendor">RDSO Railway Infrastructure</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#292C2D] font-semibold">
                        YOUR MESSAGE *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project requirements, building dimensions, location, or timeline..."
                        className="w-full bg-white border border-[#292C2D]/20 rounded-xl px-5 py-3.5 text-sm sm:text-base font-sans text-[#292C2D] focus:outline-none focus:border-[#292C2D] focus:ring-1 focus:ring-[#292C2D] transition-all placeholder:text-[#414141]/40"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#292C2D] hover:bg-black text-white font-mono text-xs uppercase tracking-wider py-4 rounded-xl shadow-xs transition-all duration-300 flex items-center justify-center space-x-2 font-semibold text-sm"
                    >
                      <span>{isSubmitting ? "SENDING MESSAGE..." : "SEND MESSAGE"}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </form>
                )}
              </div>

              {/* MOBILE & TABLET ONLY: Clean Social Media Icons BELOW FORM */}
              <div className="block laptop:hidden pt-2 px-1">
                <SocialMediaIcons />
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>

      {/* 2. OUR ADDRESSES SECTION (RIGHT BELOW CTA SECTION) */}
      <div className="w-full bg-[#F7F7F5] py-16 sm:py-20 px-6 sm:px-8 laptop:px-12 border-t border-[#292C2D]/10">
        <MotionWrapper className="max-w-8xl mx-auto w-full space-y-10" direction="up">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#292C2D]/10 pb-6">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-[#414141] font-bold block">
                LOCATIONS & PRESENCE
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl laptop:text-4xl font-light text-[#292C2D] tracking-tight uppercase">
                OUR ADDRESSES
              </h2>
            </div>
            <p className="font-sans text-xs sm:text-sm font-light text-[#414141] max-w-md">
              Strategic corporate and regional office locations serving industrial infrastructure across India.
            </p>
          </div>

          {/* 4 Addresses Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 laptop:grid-cols-4 gap-6 sm:gap-8">
            {officeAddresses.map((office, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#292C2D]/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-[#292C2D]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="space-y-4">
                  {/* Header Pill & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#414141] font-bold bg-[#292C2D]/5 px-3 py-1 rounded-full border border-[#292C2D]/10">
                      {office.city}
                    </span>
                    <div className="w-9 h-9 rounded-full border border-[#292C2D]/15 bg-[#F7F7F5] text-[#292C2D] flex items-center justify-center group-hover:bg-[#292C2D] group-hover:text-white transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Office Title */}
                  <h3 className="font-sans text-xl font-normal text-[#292C2D] tracking-tight group-hover:text-black transition-colors">
                    {office.title}
                  </h3>

                  {/* Address Details */}
                  <p className="font-sans text-sm font-light text-[#414141] leading-relaxed">
                    {office.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </div>

      {/* 3. MAP SECTION AT BOTTOM */}
      <div className="w-full bg-white py-16 sm:py-20 px-6 sm:px-8 laptop:px-12 border-t border-[#292C2D]/10">
        <MotionWrapper className="max-w-8xl mx-auto w-full space-y-8" direction="up">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="font-sans text-2xl sm:text-3xl font-light text-[#292C2D] tracking-tight uppercase">
              OUR LOCATION & MANUFACTURING MAP
            </h2>
            <p className="font-sans text-sm font-light text-[#414141]">
              Explore INDSTAAL corporate headquarters and plant facilities on the interactive map below.
            </p>
          </div>

          <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-md border border-[#292C2D]/12 bg-[#F7F7F5]">
            <iframe
              src="/map.html"
              title="INDSTAAL Location Map"
              width="100%"
              height="100%"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
