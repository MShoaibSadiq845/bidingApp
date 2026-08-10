"use client";

import React, { useState } from "react";
import { useSubmitContactMutation } from "@/store/services/apiSlice";
import toast from "react-hot-toast";
import { Phone, Mail, MapPin, Send, MessageSquare } from "lucide-react";
import Loading from "@/app/(dashboard)/loading";
export default function ContactPage() {
  const [submitContact, { isLoading }] = useSubmitContactMutation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !message) {
      toast.error("Please fill in name, email, and message.");
      return;
    }

    const tid = toast.loading("Sending your message...");
    try {
      await submitContact({ name, email, address, city, message }).unwrap();
      toast.success("Message sent successfully! We will get back to you soon. ✅", { id: tid });
      setName("");
      setEmail("");
      setAddress("");
      setCity("");
      setMessage("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to send message. Please try again.", { id: tid });
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] py-16 px-4 md:px-8">
      <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column: Office Information */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#2E3D83] text-white p-8 rounded-2xl shadow-md space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">Connect with Us</span>
              <h2 className="font-['Lato'] font-bold text-[28px] mt-1 mb-3">Our Office</h2>
              <p className="text-sm text-gray-200 leading-relaxed">
                Have questions or need assistance with your bid? Our dedicated support team is available 24/7.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-300">Hotline Number</p>
                  <a href="tel:5706944002" className="font-bold text-white hover:underline">570-694-4002</a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-300">Email Address</p>
                  <a href="mailto:info@cardeposit.com" className="font-bold text-white hover:underline">info@cardeposit.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-300">Office Location</p>
                  <p className="text-gray-200">
                    Office No 6, SKB Plaza next to Bentley showroom, Umm Al Sheif Street, Sheikh Zayed Road, Dubai, UAE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-6">
            <div>
              <h2 className="font-['Lato'] font-bold text-[24px] text-gray-900 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-[#2E3D83]" />
                Send us a Message
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Fill out the form below and an administrator will review your message and reply via email.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Street Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="123 Luxury Dr"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Miami"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Message / Inquiry *</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the vehicle you're interested in or any general inquiries..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83] resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 bg-[#2E3D83] hover:bg-[#202c61] text-white font-bold px-8 py-3 rounded-lg text-sm transition-colors shadow-sm disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {isLoading ? "Sending..." : "Submit Message"}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
