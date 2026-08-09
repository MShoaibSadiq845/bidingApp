"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import { User, LogOut, Heart, PlusCircle, Menu, X, Shield, Phone, Mail } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, token } = useAppSelector((state) => state.auth);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isAdmin = user?.role === "admin";

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
    setMobileOpen(false);
    router.push("/login");
  };

  const navLinks = [
    { href: "/", label: "Home", active: pathname === "/" },
    { href: "/auctions", label: "Car Auction", active: pathname.startsWith("/auctions") },
    { href: "/sell", label: "Sell Your Car", active: pathname === "/sell" },
    { href: "/about", label: "About Us", active: pathname === "/about" },
    { href: "/contact", label: "Contact Us", active: pathname === "/contact" },
  ];

  const getBannerDetails = () => {
    if (pathname === "/") return null;
    if (pathname.startsWith("/auctions/")) return { title: "Auction Detail", breadcrumb: "Auction Detail" };
    if (pathname === "/auctions") return { title: "Car Auctions", breadcrumb: "Car Auction" };
    if (pathname === "/sell") return { title: "Sell Your Car", breadcrumb: "Sell Your Car" };
    if (pathname === "/profile") return { title: "User Profile", breadcrumb: "Profile" };
    if (pathname === "/about") return { title: "About Us", breadcrumb: "About" };
    if (pathname === "/contact") return { title: "Contact Us", breadcrumb: "Contact" };
    if (pathname === "/admin") return { title: "Admin Dashboard", breadcrumb: "Admin" };
    if (pathname.startsWith("/payment/")) return { title: "Auction Payment & Delivery", breadcrumb: "Payment" };
    if (pathname === "/login") return { title: "Login", breadcrumb: "Login" };
    if (pathname === "/register") return { title: "Register", breadcrumb: "Register" };
    return { title: "Car Deposit", breadcrumb: "Page" };
  };

  const banner = getBannerDetails();

  return (
    <header className="w-full flex flex-col relative">
      {/* Top Bar */}
      <div className="w-full bg-[#2E3D83] text-white hidden md:flex items-center justify-between px-4 md:px-[118px] h-[50px]">
        <div className="flex items-center space-x-3 text-sm">
          <Phone className="w-4 h-4" />
          <span className="font-medium">Call Us</span>
          <a href="tel:5706944002" className="font-medium hover:underline">570-694-4002</a>
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <Mail className="w-4 h-4" />
          <a href="mailto:info@cardeposit.com" className="font-medium underline hover:opacity-80">
            info@cardeposit.com
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="w-full bg-white border-b border-gray-200 shadow-sm relative z-30">
        <div className="flex items-center justify-between h-[70px] md:h-[82px] px-4 md:px-[118px]">
          {/* Logo */}
          <div className="relative w-[130px] md:w-[165px] h-[38px] md:h-[42px] shrink-0">
            <Link href="/">
              <Image src="/images/1.png" alt="Car Deposit Logo" fill className="object-contain cursor-pointer" priority />
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <div key={link.href} className="flex flex-col items-center">
                <Link
                  href={link.href}
                  className={`font-['Lato'] font-medium text-[15px] xl:text-[16px] whitespace-nowrap transition-colors ${
                    link.active ? "text-[#2E3D83] font-bold" : "text-[#545677] hover:text-[#2E3D83]"
                  }`}
                >
                  {link.label}
                </Link>
                {link.active && <span className="w-[16px] h-[3px] bg-[#2E3D83] rounded-full mt-1" />}
              </div>
            ))}
            {isAdmin && (
              <div className="flex flex-col items-center">
                <Link
                  href="/admin"
                  className={`font-['Lato'] font-medium text-[15px] xl:text-[16px] whitespace-nowrap transition-colors flex items-center gap-1 ${
                    pathname === "/admin" ? "text-[#2E3D83] font-bold" : "text-amber-600 hover:text-amber-700"
                  }`}
                >
                  <Shield className="w-4 h-4" /> Admin
                </Link>
                {pathname === "/admin" && <span className="w-[16px] h-[3px] bg-amber-500 rounded-full mt-1" />}
              </div>
            )}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/profile?tab=wishlist" className="p-2 text-gray-600 hover:text-[#2E3D83] transition-colors" title="Wishlist">
              <Heart className="w-5 h-5" />
            </Link>

            {token && user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 border border-gray-200 rounded-full py-1.5 px-3 hover:bg-gray-50 transition-colors"
                >
                  <img
                    src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <span className="font-semibold text-sm text-[#2E3D83] max-w-[90px] truncate">{user.name}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                    {isAdmin && (
                      <Link href="/admin" onClick={() => setDropdownOpen(false)} className="flex items-center px-4 py-2 text-sm text-amber-600 font-semibold hover:bg-amber-50">
                        <Shield className="w-4 h-4 mr-2" /> Admin Dashboard
                      </Link>
                    )}
                    <Link href="/profile" onClick={() => setDropdownOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <User className="w-4 h-4 mr-2" /> Profile & Bids
                    </Link>
                    <Link href="/sell" onClick={() => setDropdownOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <PlusCircle className="w-4 h-4 mr-2" /> Sell Car
                    </Link>
                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                        <LogOut className="w-4 h-4 mr-2" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login" className="text-sm font-semibold text-[#2E3D83] hover:underline">Login</Link>
                <Link href="/register" className="bg-[#2E3D83] hover:bg-[#202c61] text-white text-xs font-bold px-4 py-2 rounded-md transition-colors">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Right: Wishlist + Hamburger */}
          <div className="flex lg:hidden items-center space-x-2">
            <Link href="/profile?tab=wishlist" className="p-2 text-gray-600">
              <Heart className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-[#2E3D83] hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-gray-100 ${
            mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 py-4 space-y-1 bg-white">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  link.active ? "bg-[#EEF4FF] text-[#2E3D83]" : "text-gray-700 hover:bg-gray-50 hover:text-[#2E3D83]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                href="/admin"
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  pathname === "/admin" ? "bg-amber-50 text-amber-700" : "text-amber-600 hover:bg-amber-50"
                }`}
              >
                <Shield className="w-4 h-4" /> Admin Dashboard
              </Link>
            )}

            <div className="border-t border-gray-100 pt-3 mt-2">
              {token && user ? (
                <div className="space-y-1">
                  <div className="flex items-center gap-3 px-3 py-2 mb-2">
                    <img
                      src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover border-2 border-[#2E3D83]"
                    />
                    <div>
                      <p className="font-bold text-sm text-gray-900">{user.name}</p>
                      <p className="text-[11px] text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <Link href="/profile" className="flex items-center px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                    <User className="w-4 h-4 mr-2" /> Profile & Bids
                  </Link>
                  <Link href="/sell" className="flex items-center px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                    <PlusCircle className="w-4 h-4 mr-2" /> Sell Car
                  </Link>
                  <button onClick={handleLogout} className="flex items-center w-full px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50">
                    <LogOut className="w-4 h-4 mr-2" /> Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 px-3">
                  <Link href="/login" className="w-full text-center py-2.5 text-sm font-bold text-[#2E3D83] border border-[#2E3D83] rounded-lg hover:bg-[#EEF4FF]">
                    Login
                  </Link>
                  <Link href="/register" className="w-full text-center py-2.5 text-sm font-bold text-white bg-[#2E3D83] rounded-lg hover:bg-[#202c61]">
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile top bar info */}
            <div className="border-t border-gray-100 pt-3 mt-2 px-3 space-y-1">
              <a href="tel:5706944002" className="flex items-center gap-2 text-xs text-gray-500">
                <Phone className="w-3.5 h-3.5" /> 570-694-4002
              </a>
              <a href="mailto:info@cardeposit.com" className="flex items-center gap-2 text-xs text-gray-500">
                <Mail className="w-3.5 h-3.5" /> info@cardeposit.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subpage Banner */}
      {banner && (
        <div className="w-full bg-[#D9E6FC] py-8 md:py-10 flex flex-col items-center justify-center text-center relative shadow-inner">
          <div className="flex flex-col items-center mb-3">
            <h1 className="font-['Lato'] font-bold text-[28px] md:text-[44px] text-[#2E3D83] leading-tight mb-2">
              {banner.title}
            </h1>
            <div className="w-[80px] h-[3px] bg-[#2E3D83] rounded" />
          </div>
          <div className="flex items-center space-x-2 bg-[#C3D8FA] px-4 py-1.5 rounded-md text-sm shadow-sm mt-2">
            <Link href="/" className="font-medium text-[#545677] hover:text-[#2E3D83]">Home</Link>
            <span className="text-[#545677]">&gt;</span>
            <span className="font-medium text-[#2E3D83]">{banner.breadcrumb}</span>
          </div>
        </div>
      )}
    </header>
  );
}