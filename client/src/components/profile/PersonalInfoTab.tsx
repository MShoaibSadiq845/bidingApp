"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useGetProfileQuery, useUpdateProfileMutation, useUploadAvatarMutation } from "@/store/services/apiSlice";
import { useAppDispatch } from "@/store/hooks";
import { updateUser } from "@/store/slices/authSlice";
import toast from "react-hot-toast";
import { Camera, Upload } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function PersonalInfoLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] w-full py-12 space-y-2">
      <LoadingSpinner size="lg" />
      <span className="text-xs font-semibold text-gray-500 animate-pulse">Loading Personal Info...</span>
    </div>
  );
}

export default function PersonalInfoTab() {
  const { data: profile, isLoading } = useGetProfileQuery(undefined);
  const [updateProfile, { isLoading: isSaving }] = useUpdateProfileMutation();
  const [uploadAvatar, { isLoading: isUploading }] = useUploadAvatarMutation();
  const dispatch = useAppDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (profile) {
      setName(profile.name || "");
      setPhone(profile.phone || "");
      setAddress(profile.address || "");
      setAvatarPreview(profile.avatar || "");
    }
  }, [profile]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview immediately
    const objectUrl = URL.createObjectURL(file);
    setAvatarPreview(objectUrl);

    // Upload to Cloudinary via server
    const tid = toast.loading("Uploading photo…");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const updated = await uploadAvatar(formData).unwrap();
      dispatch(updateUser(updated));
      setAvatarPreview(updated.avatar || objectUrl);
      toast.success("Photo updated! ✅", { id: tid });
    } catch (err) {
      toast.error("Failed to upload photo.", { id: tid });
      setAvatarPreview(profile?.avatar || "");
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const tid = toast.loading("Saving profile…");
    try {
      const updated = await updateProfile({ name, phone, address }).unwrap();
      dispatch(updateUser(updated));
      setIsEditing(false);
      toast.success("Profile updated successfully! ✅", { id: tid });
    } catch (err) {
      toast.error("Failed to update profile. Please try again.", { id: tid });
    }
  };

  if (isLoading) {
    return <PersonalInfoLoading />;
  }

  const currentAvatar = avatarPreview || profile?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200";

  return (
    <div className="w-full space-y-6">
      {/* 1. Personal Information Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#2E3D83] text-white px-5 py-3 flex items-center justify-between font-bold text-sm">
          <span>Personal Information</span>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-amber-300 hover:text-amber-400 font-semibold text-xs transition-colors"
          >
            {isEditing ? "Cancel" : "✏️ Edit Profile"}
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="p-6 space-y-4 bg-[#F8FAFC]">
            {/* Avatar Upload */}
            <div className="flex items-center gap-5 pb-4 border-b border-gray-100">
              <div className="relative w-[80px] h-[80px] rounded-full overflow-hidden border-2 border-[#2E3D83] shrink-0 bg-gray-200 group">
                <Image
                  src={currentAvatar}
                  alt="Avatar"
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Change photo"
                >
                  <Camera className="w-6 h-6 text-white" />
                </button>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-700 mb-1">Profile Photo</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="flex items-center gap-1.5 bg-white border border-[#2E3D83] text-[#2E3D83] hover:bg-[#2E3D83] hover:text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {isUploading ? "Uploading..." : "Upload Photo"}
                </button>
                <p className="text-[10px] text-gray-400 mt-1">JPG, PNG or WEBP · Max 5 MB</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555-0199"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="123 Main Street, City, Country"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2E3D83]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="bg-[#2E3D83] hover:bg-[#202c61] text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-colors shadow"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        ) : (
          <div className="p-6 flex flex-col md:flex-row items-center md:items-start gap-6 bg-[#F8FAFC]">
            {/* Avatar */}
            <div className="relative w-[90px] h-[90px] rounded-full overflow-hidden border-2 border-[#2E3D83] shrink-0 bg-gray-200">
              <Image
                src={profile?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                alt={profile?.name || "Avatar"}
                fill
                className="object-cover"
              />
            </div>

            {/* Fields */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 text-xs text-gray-700 w-full">
              <div>
                <span className="font-semibold text-gray-500 block mb-0.5">Full Name</span>
                <span className="font-extrabold text-sm text-gray-900">{profile?.name || "—"}</span>
              </div>

              <div>
                <span className="font-semibold text-gray-500 block mb-0.5">Email</span>
                <span className="font-medium text-xs text-gray-800">{profile?.email || "—"}</span>
              </div>

              <div>
                <span className="font-semibold text-gray-500 block mb-0.5">Mobile Number</span>
                <span className="font-medium text-xs text-gray-800">{profile?.phone || "Not provided"}</span>
              </div>

              <div className="col-span-2">
                <span className="font-semibold text-gray-500 block mb-0.5">Address</span>
                <span className="font-medium text-xs text-gray-800">{profile?.address || "Not provided"}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}