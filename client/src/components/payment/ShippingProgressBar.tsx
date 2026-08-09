"use client";

import React, { useEffect, useState } from "react";
import { useSocket } from "@/hooks/useSocket";
import { CheckCircle2, Truck, Package, Clock } from "lucide-react";

interface ShippingProgressBarProps {
  carId: string;
  initialShippingStatus?: string;
}

export default function ShippingProgressBar({ carId, initialShippingStatus = "ready_for_shipping" }: ShippingProgressBarProps) {
  const { socket, joinCarRoom, leaveCarRoom } = useSocket();
  const [shippingStatus, setShippingStatus] = useState<string>(initialShippingStatus);

  useEffect(() => {
    if (carId) joinCarRoom(carId);

    if (socket) {
      const handleShippingUpdate = (data: any) => {
        if (data.carId === carId && data.shippingStatus) {
          setShippingStatus(data.shippingStatus);
        }
      };

      socket.on("shipping_update", handleShippingUpdate);

      return () => {
        socket.off("shipping_update", handleShippingUpdate);
        leaveCarRoom(carId);
      };
    }
  }, [socket, carId]);

  const getStepStatus = (stepName: string) => {
    if (shippingStatus === "delivered") return "completed";
    if (shippingStatus === "in_transit") {
      if (stepName === "ready_for_shipping" || stepName === "in_transit") return "completed";
      return "pending";
    }
    if (stepName === "ready_for_shipping") return "completed";
    return "pending";
  };

  const isCompleted = shippingStatus === "delivered";
  const isInTransit = shippingStatus === "in_transit";

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-md space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h3 className="font-bold text-lg text-[#2E3D83]">Live Shipping & Delivery Tracker</h3>
          <p className="text-xs text-gray-500">Real-time status auto-updates every ~15-30 seconds via Socket.IO</p>
        </div>
        <span className="text-xs font-mono font-bold bg-[#2E3D83] text-amber-300 px-3 py-1 rounded-full uppercase">
          {shippingStatus.replace(/_/g, " ")}
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="relative px-4 py-4">
        {/* Track Line */}
        <div className="w-full bg-gray-200 h-2 rounded-full absolute top-8 left-0 right-0 z-0">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-700"
            style={{
              width: isCompleted ? "100%" : isInTransit ? "66%" : "33%",
            }}
          ></div>
        </div>

        {/* Steps */}
        <div className="relative z-10 flex justify-between items-center text-xs">
          {/* Step 1: Ready For Shipping */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold shadow">
              <Package className="w-4 h-4" />
            </div>
            <span className="mt-2 font-bold text-emerald-700">Ready For Shipping</span>
          </div>

          {/* Step 2: In Transit */}
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold shadow ${
                getStepStatus("in_transit") === "completed"
                  ? "bg-emerald-500 text-white"
                  : "bg-gray-200 text-gray-500 border-2 border-white"
              }`}
            >
              <Truck className="w-4 h-4" />
            </div>
            <span
              className={`mt-2 font-bold ${
                getStepStatus("in_transit") === "completed" ? "text-emerald-700" : "text-gray-400"
              }`}
            >
              In Transit
            </span>
          </div>

          {/* Step 3: Delivered */}
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold shadow ${
                isCompleted
                  ? "bg-emerald-500 text-white"
                  : "bg-gray-200 text-gray-500 border-2 border-white"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className={`mt-2 font-bold ${isCompleted ? "text-emerald-700" : "text-gray-400"}`}>
              Delivered
            </span>
          </div>
        </div>
      </div>

      {isCompleted && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-4 text-center">
          <p className="font-extrabold text-emerald-800 text-sm">
            🎉 Vehicle Delivery Confirmed! Auction is marked as completed.
          </p>
        </div>
      )}
    </div>
  );
}
