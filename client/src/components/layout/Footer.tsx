"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#2E3D83] text-white pt-10 md:pt-16 pb-8 px-4 md:px-[118px] border-t border-[#656565]">
      {/* Main Footer Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Column 1: Logo, Description & Social Icons */}
        <div className="flex flex-col space-y-6">
          <div className="relative w-[165px] h-[42px]">
            <Image
              src="/images/1.png"
              alt="Car Deposit Logo"
              fill
              className="object-contain"
            />
          </div>
          <p className="font-['Lato'] font-normal text-[16px] text-[#B9B9B9] leading-[150%] max-w-[408px]">
            Lorem ipsum dolor sit amet consectetur. Mauris eu convallis proin turpis pretium donec orci semper. Sit suscipit lacus cras commodo in lectus sed egestas. Mattis egestas sit viverra pretium tincidunt libero. Suspendisse aliquam donec leo nisl purus et quam pulvinar. Odio egestas egestas tristique et lectus viverra in sed mauris.
          </p>
          <div>
            <h4 className="font-['Lato'] font-bold text-[20px] tracking-[1.5%] mb-2">
              Follow Us
            </h4>
            <div className="w-[52px] h-[3px] bg-white mb-4 rounded"></div>
            <div className="flex items-center space-x-3">
              <Link href="#" className="w-[36px] h-[36px] rounded-full bg-[#023D95] flex items-center justify-center hover:opacity-80 transition-opacity relative">
                <Image src="/images/6.png" alt="Social Icon 1" width={18} height={18} className="object-contain" />
              </Link>
              <Link href="#" className="w-[36px] h-[36px] rounded-full bg-[#023D95] flex items-center justify-center hover:opacity-80 transition-opacity relative">
                <Image src="/images/7.png" alt="Social Icon 2" width={18} height={18} className="object-contain" />
              </Link>
              <Link href="#" className="w-[36px] h-[36px] rounded-full bg-[#023D95] flex items-center justify-center hover:opacity-80 transition-opacity relative">
                <Image src="/images/8.png" alt="Social Icon 3" width={18} height={18} className="object-contain" />
              </Link>
              <Link href="#" className="w-[36px] h-[36px] rounded-full bg-[#023D95] flex items-center justify-center hover:opacity-80 transition-opacity relative">
                <Image src="/images/9.png" alt="Social Icon 4" width={18} height={18} className="object-contain" />
              </Link>
            </div>
          </div>
        </div>

        {/* Column 2: Home Quick Links */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-['Lato'] font-bold text-[20px] mb-2">Home</h3>
          <Link href="/help" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            Help Center
          </Link>
          <Link href="/faq" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            FAQ
          </Link>
          <Link href="/profile" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            My Account
          </Link>
          <Link href="/profile" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            My Account
          </Link>
        </div>

        {/* Column 3: Car Auction Quick Links */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-['Lato'] font-bold text-[20px] mb-2">Car Aucation</h3>
          <Link href="/help" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            Help Center
          </Link>
          <Link href="/faq" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            FAQ
          </Link>
          <Link href="/profile" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            My Account
          </Link>
          <Link href="/profile" className="font-['Lato'] font-normal text-[20px] text-white hover:opacity-80 transition-opacity">
            My Account
          </Link>
        </div>

        {/* Column 4: About Us & Contact Timeline */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-['Lato'] font-bold text-[20px] mb-2">About us</h3>
          
          <div className="relative pl-6 space-y-6">
            {/* Vertical Timeline Line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-[3px] bg-white"></div>

            {/* Hot Line Number */}
            <div className="flex items-start space-x-3 relative">
              <div className="absolute -left-6 top-1.5 w-[16px] h-[16px] bg-white rounded-full border-2 border-[#2E3D83] z-10"></div>
              <div className="flex items-start space-x-2">
                <div className="relative w-[16px] h-[16px] mt-1 shrink-0">
                  <Image src="/images/38.png" alt="Phone Icon" fill className="object-contain" />
                </div>
                <div>
                  <p className="text-[12px] text-gray-300">Hot Line Number</p>
                  <a href="tel:+0542114444" className="font-medium text-[14px] hover:underline">+054 211 4444</a>
                </div>
              </div>
            </div>

            {/* Email Id */}
            <div className="flex items-start space-x-3 relative">
              <div className="absolute -left-6 top-1.5 w-[16px] h-[16px] bg-white rounded-full border-2 border-[#2E3D83] z-10"></div>
              <div className="flex items-start space-x-2">
                <div className="relative w-[16px] h-[16px] mt-1 shrink-0">
                  <Image src="/images/39.png" alt="Email Icon" fill className="object-contain" />
                </div>
                <div>
                  <p className="text-[12px] text-gray-300">Email Id</p>
                  <a href="mailto:info@cardeposit.com" className="font-medium text-[14px] hover:underline">info@cardeposit.com</a>
                </div>
              </div>
            </div>

            {/* Office Address */}
            <div className="flex items-start space-x-3 relative">
              <div className="absolute -left-6 top-1.5 w-[16px] h-[16px] bg-white rounded-full border-2 border-[#2E3D83] z-10"></div>
              <div className="flex items-start space-x-2">
                <div className="relative w-[16px] h-[16px] mt-1 shrink-0">
                  <Image src="/images/40.png" alt="Location Icon" fill className="object-contain" />
                </div>
                <p className="text-[12px] text-gray-200 leading-relaxed">
                  Office No 6, SKB Plaza next to Bentley showroom, Umm Al Sheif Street, Sheikh Zayed Road, Dubai, UAE
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Horizontal Divider */}
      <div className="w-full h-[1px] bg-[#656565] my-6"></div>

      {/* Copyright Footer Text */}
      <div className="text-center">
        <p className="font-['Lato'] font-medium text-[20px] tracking-[1.5%] underline decoration-solid text-white">
          Copyright 2022 All Rights Reserved
        </p>
      </div>
    </footer>
  );
}