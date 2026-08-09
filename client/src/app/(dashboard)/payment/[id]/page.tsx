"use client";

import React, { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useGetCarByIdQuery, useProcessPaymentMutation, useGetPaymentByCarQuery } from "@/store/services/apiSlice";
import ShippingProgressBar from "@/components/payment/ShippingProgressBar";
import { CreditCard, CheckCircle, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

const paymentSchema = yup.object().shape({
  cardNumber: yup
    .string()
    .matches(/^\d{16}$/, "Card number must be 16 digits")
    .required("Card number is required"),
  expiryDate: yup
    .string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Expiry format must be MM/YY")
    .required("Expiry date is required"),
  cvv: yup
    .string()
    .matches(/^\d{3,4}$/, "CVV must be 3 or 4 digits")
    .required("CVV is required"),
});

type PaymentFormData = yup.InferType<typeof paymentSchema>;

export default function PaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const carId = resolvedParams.id;

  const { data: car, isLoading: carLoading } = useGetCarByIdQuery(carId);
  const { data: existingPayment, refetch: refetchPayment } = useGetPaymentByCarQuery(carId);
  const [processPayment, { isLoading: isPaying }] = useProcessPaymentMutation();

  const [paymentDone, setPaymentDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormData>({
    resolver: yupResolver(paymentSchema),
  });

  if (carLoading) {
    return (
      <div className="w-full max-w-[1240px] mx-auto py-16 px-4 space-y-6">
        <div className="bg-gray-200 animate-pulse h-12 rounded-xl"></div>
        <div className="bg-gray-200 animate-pulse h-64 rounded-xl"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="w-full max-w-[1240px] mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold text-red-600">Car Not Found</h2>
        <Link href="/auctions" className="mt-4 inline-block bg-[#2E3D83] text-white px-6 py-2 rounded-lg">
          Return to Auctions
        </Link>
      </div>
    );
  }

  const isPaid = car.status === "paid" || car.status === "completed" || existingPayment || paymentDone;
  const price = car.currentBid || car.startingPrice || 60000;

  const onPaymentSubmit = async (data: PaymentFormData) => {
    const tid = toast.loading("💳 Processing your payment…");
    try {
      await processPayment({ carId, amount: price }).unwrap();
      setPaymentDone(true);
      refetchPayment();
      toast.success("🎉 Payment successful! Your vehicle is being shipped.", { id: tid });
    } catch (err: any) {
      toast.error(err?.data?.message || "Payment processing failed. Please try again.", { id: tid });
    }
  };

  return (
    <div className="w-full max-w-[1240px] mx-auto py-10 px-4 md:px-8 space-y-10 min-h-screen">
      {/* Header Banner */}
      <div className="bg-[#2E3D83] text-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="font-extrabold text-2xl md:text-3xl">Payment & Shipping Checkout</h1>
          <p className="text-xs text-amber-300 mt-1 font-medium">
            Vehicle: {car.title} • Lot No: {car.lotNumber || 'LOT-279621'}
          </p>
        </div>
        <span className="text-2xl font-extrabold bg-amber-400 text-gray-900 px-5 py-2 rounded-lg shadow">
          ${price.toLocaleString()}
        </span>
      </div>

      {/* Auction Detail Summary Section (winning date, end date, lot no) */}
      <div className="bg-[#EEF4FF] rounded-xl p-6 border border-[#D0E0FF] shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
        <div>
          <span className="text-xs text-gray-500 font-semibold uppercase block">Winning / End Date</span>
          <span className="font-extrabold text-base text-gray-900">
            {car.winDate ? new Date(car.winDate).toLocaleDateString() : new Date(car.endDate).toLocaleDateString()}
          </span>
        </div>

        <div>
          <span className="text-xs text-gray-500 font-semibold uppercase block">End Time</span>
          <span className="font-extrabold text-base text-gray-900">06:00 PM</span>
        </div>

        <div>
          <span className="text-xs text-gray-500 font-semibold uppercase block">Winning Bid</span>
          <span className="font-extrabold text-base text-emerald-600">${price.toLocaleString()}</span>
        </div>

        <div>
          <span className="text-xs text-gray-500 font-semibold uppercase block">Lot No.</span>
          <span className="font-extrabold text-base text-[#2E3D83]">{car.lotNumber || 'LOT-279621'}</span>
        </div>
      </div>

      {/* Payment Form / Status Box */}
      {!isPaid ? (
        <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-lg max-w-xl mx-auto space-y-6">
          <div className="flex items-center space-x-3 border-b pb-4">
            <CreditCard className="w-6 h-6 text-[#2E3D83]" />
            <h2 className="font-extrabold text-xl text-[#2E3D83]">Enter Payment Information</h2>
          </div>



          <form onSubmit={handleSubmit(onPaymentSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Card Number</label>
              <input
                type="text"
                placeholder="4532000000008923"
                {...register("cardNumber")}
                className={`w-full border ${
                  errors.cardNumber ? "border-red-500" : "border-gray-300"
                } rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E3D83]`}
              />
              {errors.cardNumber && <p className="mt-1 text-xs text-red-500">{errors.cardNumber.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Expiry Date (MM/YY)</label>
                <input
                  type="text"
                  placeholder="12/28"
                  {...register("expiryDate")}
                  className={`w-full border ${
                    errors.expiryDate ? "border-red-500" : "border-gray-300"
                  } rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E3D83]`}
                />
                {errors.expiryDate && <p className="mt-1 text-xs text-red-500">{errors.expiryDate.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">CVV</label>
                <input
                  type="password"
                  placeholder="123"
                  {...register("cvv")}
                  className={`w-full border ${
                    errors.cvv ? "border-red-500" : "border-gray-300"
                  } rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E3D83]`}
                />
                {errors.cvv && <p className="mt-1 text-xs text-red-500">{errors.cvv.message}</p>}
              </div>
            </div>

            <div className="flex items-center text-xs text-gray-500 space-x-2 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Encrypted 256-bit SSL transaction guaranteed by Car Deposit.</span>
            </div>

            <button
              type="submit"
              disabled={isPaying}
              className={`w-full bg-[#2E3D83] hover:bg-[#202c61] text-white font-extrabold py-4 rounded-xl shadow-md transition-all uppercase tracking-wider text-sm ${
                isPaying ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isPaying ? "Processing Payment..." : `Make Payment ($${price.toLocaleString()})`}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-6 shadow-sm flex items-center gap-4">
          <CheckCircle className="w-10 h-10 text-emerald-600 shrink-0" />
          <div>
            <h3 className="font-extrabold text-emerald-800 text-lg">Payment Confirmed!</h3>
            <p className="text-xs text-emerald-700">
              Your payment for <strong>{car.title}</strong> has been received. Your vehicle shipping is now active below.
            </p>
          </div>
        </div>
      )}

      {/* Shipping Progress Bar (Auto-updates every ~15-30s via Socket.IO) */}
      <ShippingProgressBar carId={car._id} initialShippingStatus={car.shippingStatus || "ready_for_shipping"} />
    </div>
  );
}
