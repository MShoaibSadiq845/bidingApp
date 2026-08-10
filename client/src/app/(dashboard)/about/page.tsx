"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trophy, Star, Users, History, Calendar, CheckCircle } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function AboutLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full py-20 space-y-2">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading About Us...</span>
    </div>
  );
}

function AboutContent() {
  const stats = [
    { value: "10K+", label: "Luxury Cars Auctioned", icon: <Trophy className="w-6 h-6 text-amber-400" /> },
    { value: "99.8%", label: "Happy Buyers", icon: <Star className="w-6 h-6 text-amber-400" /> },
    { value: "50+", label: "Dealer Networks", icon: <Users className="w-6 h-6 text-amber-400" /> },
    { value: "12+", label: "Years of Heritage", icon: <History className="w-6 h-6 text-amber-400" /> },
  ];

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
      title: "Porsche 911 GT3 RS",
      category: "Supercar",
    },
    {
      url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
      title: "BMW M4 Competition",
      category: "Sports Coupe",
    },
    {
      url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800",
      title: "Audi R8 V10 Decennium",
      category: "Exotic",
    },
    {
      url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
      title: "Mercedes-AMG GT R",
      category: "Track Edition",
    },
  ];

  const milestones = [
    { year: "2014", title: "Foundation", desc: "Started with a physical showroom catering to ultra-luxury collectors." },
    { year: "2018", title: "Going Digital", desc: "Launched our bespoke online live bidding engine with socket integration." },
    { year: "2021", title: "Global Expansion", desc: "Opened shipping routes across North America, Europe, and UAE." },
    { year: "2026", title: "AI Auction Engine", desc: "Pioneering intelligent price protection and real-time bidder verification." },
  ];

  return (
    <div className="w-full bg-[#F8FAFC]">
      {/* Hero Section */}
      <section className="w-full max-w-[1280px] mx-auto py-16 px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-sm font-bold text-[#2E3D83] tracking-widest uppercase bg-[#EEF4FF] px-3 py-1.5 rounded-full">
            Our Heritage & Story
          </span>
          <h2 className="font-['Lato'] font-extrabold text-[32px] md:text-[44px] text-gray-900 leading-tight">
            Where Premium Craftsmanship Meets Live Bidding Excellence
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            At Car Deposit, we believe that buying a luxury or high-performance vehicle should be an exhilarating experience. Founded by collectors for collectors, our online platform has digitized the prestige auction house experience, offering total transparency, real-time bid validation, and fully insured white-glove transport.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-sm text-gray-700 font-semibold">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
              100% Insured Shipping & Title Processing
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-700 font-semibold">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
              Rigorous 150-Point Inspection on All Vehicles
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-700 font-semibold">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
              Real-time Socket.IO Instant Bid Synchronization
            </div>
          </div>
          <div className="pt-4">
            <Link
              href="/auctions"
              className="inline-block bg-[#2E3D83] hover:bg-[#202c61] text-white font-bold px-8 py-3 rounded-lg text-sm transition-all shadow hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Explore Live Auctions
            </Link>
          </div>
        </div>

        {/* Feature Right Showcase Image */}
        <div className="relative w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden border border-gray-200 shadow-xl group">
          <Image
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"
            alt="Porsche 911 Detail"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 md:p-8">
            <div className="text-white space-y-1">
              <span className="text-xs text-amber-400 font-bold tracking-wider uppercase">Curated Masterpieces</span>
              <h3 className="font-bold text-lg md:text-xl">Legacy of Pure Adrenaline</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="w-full bg-[#2E3D83] text-white py-12 shadow-md">
        <div className="w-full max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-2 flex flex-col items-center">
              <div className="p-3 bg-white/10 rounded-full mb-1">{stat.icon}</div>
              <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">{stat.value}</h3>
              <p className="text-xs md:text-sm text-gray-300 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Milestone History Timeline */}
      <section className="w-full max-w-[1280px] mx-auto py-20 px-4 md:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-['Lato'] font-bold text-[28px] md:text-[36px] text-gray-900">Our Road to the Top</h2>
          <p className="text-gray-500 text-sm">Tracing our journey from a local boutique to a globally trusted online auction network.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {milestones.map((m, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="absolute -top-4 left-6 bg-amber-400 text-gray-900 font-extrabold text-xs px-3 py-1 rounded-full shadow flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {m.year}
              </div>
              <h4 className="font-bold text-lg text-[#2E3D83] mt-4 mb-2">{m.title}</h4>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* High-quality Car Showcase Gallery */}
      <section className="w-full max-w-[1280px] mx-auto py-16 px-4 md:px-8 border-t border-gray-200 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-['Lato'] font-bold text-[28px] md:text-[36px] text-gray-900">Elite Auction Gallery</h2>
            <p className="text-gray-500 text-sm">Examples of recently closed and iconic auctions on our live floor.</p>
          </div>
          <Link href="/auctions" className="text-[#2E3D83] font-bold text-sm hover:underline shrink-0">
            View Live Auction Floor →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between">
              <div className="relative w-full h-[180px] overflow-hidden">
                <Image
                  src={img.url}
                  alt={img.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-[#2E3D83] text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {img.category}
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-bold text-gray-800 text-sm line-clamp-1">{img.title}</h4>
                <p className="text-[11px] text-gray-400">Inspected & Certified</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<AboutLoading />}>
      <AboutContent />
    </Suspense>
  );
}