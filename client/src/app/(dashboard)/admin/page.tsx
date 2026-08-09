"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import {
  useGetWonAuctionsQuery,
  useUpdateShippingMutation,
  useGetAdminContactsQuery,
} from "@/store/services/apiSlice";
import { Shield, Trophy, MessageSquare, Mail, Truck, Calendar, User, Search, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const router = useRouter();
  const { user, token } = useAppSelector((state) => state.auth);

  // Guard: Redirect if not admin
  useEffect(() => {
    if (!token || !user) {
      router.push("/login");
    } else if (user.role !== "admin") {
      toast.error("Access denied. Admin portal requires administrator privileges.");
      router.push("/");
    }
  }, [user, token, router]);

  const [activeTab, setActiveTab] = useState<"won" | "contacts">("won");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: wonAuctions, isLoading: isLoadingWon, refetch: refetchWon } = useGetWonAuctionsQuery(undefined, {
    skip: user?.role !== "admin",
  });

  const { data: contacts, isLoading: isLoadingContacts, refetch: refetchContacts } = useGetAdminContactsQuery(undefined, {
    skip: user?.role !== "admin",
  });

  const [updateShipping, { isLoading: isUpdatingShipping }] = useUpdateShippingMutation();

  const handleStatusChange = async (carId: string, currentStatus: string, newStatus: string) => {
    if (currentStatus === newStatus) return;
    const tid = toast.loading("Updating shipping status...");
    try {
      await updateShipping({ carId, shippingStatus: newStatus }).unwrap();
      toast.success("Shipping status updated successfully!", { id: tid });
      refetchWon();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update shipping status.", { id: tid });
    }
  };

  const filteredAuctions = wonAuctions?.filter((item: any) => {
    const term = searchTerm.toLowerCase();
    return (
      item.car.title.toLowerCase().includes(term) ||
      item.car.make.toLowerCase().includes(term) ||
      item.car.model.toLowerCase().includes(term) ||
      item.winner?.name?.toLowerCase().includes(term) ||
      item.winner?.email?.toLowerCase().includes(term)
    );
  }) || [];

  const filteredContacts = contacts?.filter((c: any) => {
    const term = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.message.toLowerCase().includes(term)
    );
  }) || [];

  if (!user || user.role !== "admin") {
    return (
      <div className="w-full min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Shield className="w-12 h-12 text-red-500 mx-auto animate-pulse" />
          <h3 className="text-xl font-bold text-gray-800">Access Denied</h3>
          <p className="text-xs text-gray-500">Checking your administrator credentials...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto py-10 px-4 md:px-8 space-y-8 min-h-screen">
      {/* Title Bar */}
      <div className="bg-[#2E3D83] text-white px-6 py-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-400 text-gray-900 rounded-xl">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-['Lato'] font-extrabold text-[24px] tracking-tight">Admin Management views</h2>
            <p className="text-xs text-amber-300 font-medium">
              Update shipment statuses, track payments, and manage user contact forms.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            refetchWon();
            refetchContacts();
            toast.success("Data refreshed!");
          }}
          className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-lg border border-white/20 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Refresh Data
        </button>
      </div>

      {/* Tabs and Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-4">
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => {
              setActiveTab("won");
              setSearchTerm("");
            }}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "won"
                ? "bg-white text-[#2E3D83] shadow-sm"
                : "text-gray-600 hover:text-[#2E3D83]"
            }`}
          >
            <Trophy className="w-4 h-4" /> Won Auctions & Delivery
          </button>
          <button
            onClick={() => {
              setActiveTab("contacts");
              setSearchTerm("");
            }}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "contacts"
                ? "bg-white text-[#2E3D83] shadow-sm"
                : "text-gray-600 hover:text-[#2E3D83]"
            }`}
          >
            <MessageSquare className="w-4 h-4" /> User Messages ({contacts?.length || 0})
          </button>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder={
              activeTab === "won" ? "Search car or winner name..." : "Search messages, name, email..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-[#2E3D83] bg-white shadow-sm"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        {activeTab === "won" ? (
          <div>
            {isLoadingWon ? (
              <div className="p-12 text-center text-gray-500 space-y-2">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#2E3D83]" />
                <p className="text-sm font-medium">Fetching won auctions...</p>
              </div>
            ) : filteredAuctions.length === 0 ? (
              <div className="p-16 text-center text-gray-500">
                <Truck className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm font-semibold">No won auctions found.</p>
                <p className="text-xs text-gray-400 mt-1">Once a user wins and pays for a car, it will show up here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-[11px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                      <th className="p-4">Car Details</th>
                      <th className="p-4">Winner Details</th>
                      <th className="p-4">Winning Amount</th>
                      <th className="p-4">Transaction Details</th>
                      <th className="p-4">Shipping Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs">
                    {filteredAuctions.map((item: any) => (
                      <tr key={item.car._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-gray-100 border border-gray-200">
                              <img
                                src={item.car.photos?.[0] || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=200"}
                                alt={item.car.title}
                                className="object-cover w-full h-full"
                              />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 text-sm">{item.car.title}</p>
                              <p className="text-[10px] text-gray-400">
                                Lot: {item.car.lotNumber} • Make: {item.car.make} • Year: {item.car.year}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="space-y-0.5">
                            <p className="font-semibold text-gray-800 flex items-center gap-1">
                              <User className="w-3.5 h-3.5 text-gray-400" />
                              {item.winner?.name || "—"}
                            </p>
                            <p className="text-gray-500 font-mono">{item.winner?.email || "—"}</p>
                            <p className="text-gray-400">{item.winner?.phone || "—"}</p>
                          </div>
                        </td>
                        <td className="p-4 font-bold text-sm text-[#2E3D83]">
                          ${item.car.currentBid?.toLocaleString()}
                        </td>
                        <td className="p-4">
                          {item.payment ? (
                            <div className="space-y-1">
                              <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                                Paid
                              </span>
                              <p className="text-gray-500 font-mono text-[10px]">{item.payment.transactionId}</p>
                              <p className="text-[10px] text-gray-400 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(item.payment.winDate).toLocaleDateString()}
                              </p>
                            </div>
                          ) : (
                            <span className="inline-block bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                              Ended - Unpaid
                            </span>
                          )}
                        </td>
                        <td className="p-4">
                          <select
                            value={item.car.shippingStatus || "ready_for_shipping"}
                            onChange={(e) =>
                              handleStatusChange(item.car._id, item.car.shippingStatus, e.target.value)
                            }
                            disabled={isUpdatingShipping}
                            className="bg-white border border-gray-300 rounded-lg px-2 py-1.5 font-semibold text-gray-800 focus:outline-none focus:border-[#2E3D83] cursor-pointer text-xs"
                          >
                            <option value="ready_for_shipping">Ready For Shipping</option>
                            <option value="in_transit">In Transit</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div>
            {isLoadingContacts ? (
              <div className="p-12 text-center text-gray-500 space-y-2">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#2E3D83]" />
                <p className="text-sm font-medium">Fetching messages...</p>
              </div>
            ) : filteredContacts.length === 0 ? (
              <div className="p-16 text-center text-gray-500">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm font-semibold">No messages found.</p>
                <p className="text-xs text-gray-400 mt-1">Contact form submissions from users will show up here.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {filteredContacts.map((c: any) => (
                  <div key={c._id} className="p-6 hover:bg-gray-50/50 transition-colors space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                      <div>
                        <h4 className="font-bold text-sm text-gray-900">{c.name}</h4>
                        <p className="text-xs text-gray-500 font-mono flex items-center gap-1 mt-0.5">
                          <Mail className="w-3.5 h-3.5 text-gray-400" />
                          {c.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-gray-400 font-mono">
                          {new Date(c.createdAt).toLocaleString()}
                        </span>
                        <a
                          href={`mailto:${c.email}?subject=Reply to your Car Deposit Inquiry&body=Hi ${c.name},%0D%0A%0D%0AThank you for contacting us regarding your inquiry. Here is our response:`}
                          className="inline-flex items-center gap-1.5 bg-[#2E3D83] hover:bg-[#202c61] text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors shadow-sm"
                        >
                          <Mail className="w-3.5 h-3.5" /> Reply to User
                        </a>
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-xs text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {c.message}
                    </div>

                    {(c.address || c.city) && (
                      <p className="text-[10px] text-gray-400">
                        📍 Location: {c.address ? `${c.address}, ` : ""}
                        {c.city || ""}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
