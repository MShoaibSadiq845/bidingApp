"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import toast from "react-hot-toast";

const schema = yup.object().shape({
  sellerType: yup.string().required("Please select dealer or private party"),
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  vin: yup.string().required("VIN is required"),
  year: yup.string().required("Year is required"),
  make: yup.string().required("Make is required"),
  model: yup.string().required("Model is required"),
  mileage: yup.string().required("Mileage is required"),
  engineSize: yup.string().optional(),
  paint: yup.string().required("Paint is required"),
  hasGccSpecs: yup.string().optional(),
  features: yup.string().optional(),
  accidentHistory: yup.string().optional(),
  serviceHistory: yup.string().optional(),
  isModified: yup.string().optional(),
  maxBid: yup.string().required("Max bid / Starting price is required"),
  photo: yup.mixed().required("Please upload a photo"),
});

export default function SellCarForm() {
  const router = useRouter();
  const { user, token } = useAppSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      sellerType: "Private party",
      isModified: "Completely stock",
    },
  });

  const sellerType = watch("sellerType");
  const isModified = watch("isModified");
  const photo = watch("photo") as any;

  const onSubmit = async (data: any) => {
    if (!token || !user) {
      toast.error("Please sign in first to list your car for auction.");
      return;
    }

    if (!data.photo || data.photo.length === 0) {
      toast.error("Please upload at least one photo.");
      return;
    }

    const tid = toast.loading("🚗 Listing your car for auction…");
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("sellerType", data.sellerType);
      formData.append("sellerFirstName", data.firstName);
      formData.append("sellerLastName", data.lastName);
      formData.append("sellerEmail", data.email);
      formData.append("sellerPhone", data.phone);
      formData.append("vin", data.vin);
      formData.append("year", data.year);
      formData.append("make", data.make);
      formData.append("model", data.model);
      formData.append("mileage", data.mileage);
      formData.append("engineSize", data.engineSize || "");
      formData.append("paint", data.paint);
      formData.append("hasGccSpecs", data.hasGccSpecs || "");
      formData.append("description", data.features || "No description provided"); // Map features to description
      formData.append("accidentHistory", data.accidentHistory || "");
      formData.append("serviceHistory", data.serviceHistory || "");
      formData.append("isModified", data.isModified);
      formData.append("startingPrice", data.maxBid);
      formData.append("category", "sedan"); // Default category as it's required by backend schema
      formData.append("title", `${data.year} ${data.make} ${data.model}`); // Generate title

      // Append the actual file
      formData.append("photo", data.photo[0]);

      const response = await fetch(`${process.env.NEXT_DEPLOY_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/cars`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create listing");
      }

      const result = await response.json();
      toast.success("🎉 Car listed for auction successfully!", { id: tid });
      router.push(`/auctions/${result._id}`);
    } catch (err: any) {
      toast.error(err.message || "Failed to create car auction. Please try again.", { id: tid });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 md:px-8 bg-white text-gray-800">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold mb-4 font-sans tracking-tight">Tell us about your car</h1>
        <p className="text-sm text-gray-600 leading-relaxed max-w-3xl mb-4">
          Please give us some basics about yourself and car you'd like to sell . We'll also need details about the car's title status as well as 50 photos that highlight the car's exterior and interior condition.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
          We'll respond to your application within a business day, and we work with you to build a custom and professional listing and get the auction live.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Your Info Section */}
        <div className="bg-[#EBF2FA] rounded-md p-8 border border-transparent shadow-sm">
          <h2 className="text-lg font-bold mb-1 inline-block border-b-2 border-yellow-400 pb-1">Your Info</h2>

          <div className="mt-6 mb-4">
            <label className="block text-sm font-semibold mb-2">Dealer or Private party?</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setValue("sellerType", "Dealer")}
                className={`px-6 py-2 text-sm font-medium border rounded-md transition-colors ${sellerType === "Dealer" ? "bg-white border-gray-400 shadow-sm" : "bg-transparent border-gray-300 text-gray-600"}`}
              >
                Dealer
              </button>
              <button
                type="button"
                onClick={() => setValue("sellerType", "Private party")}
                className={`px-6 py-2 text-sm font-medium border rounded-md transition-colors ${sellerType === "Private party" ? "bg-white border-gray-400 shadow-sm" : "bg-transparent border-gray-300 text-gray-600"}`}
              >
                Private party
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">First name*</label>
              <input
                type="text"
                {...register("firstName")}
                className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Last name*</label>
              <input
                type="text"
                {...register("lastName")}
                className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Email*</label>
              <input
                type="email"
                {...register("email")}
                className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">phone number*</label>
              <div className="flex border border-gray-300 rounded-sm bg-white focus-within:border-blue-500">
                <select className="p-2.5 bg-transparent border-r outline-none text-sm text-gray-600">
                  <option>PK (92)</option>
                  <option>US (1)</option>
                  <option>UK (44)</option>
                </select>
                <input
                  type="tel"
                  {...register("phone")}
                  className={`w-full p-2.5 outline-none ${errors.phone ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>
          </div>
        </div>

        {/* Car Details Section */}
        <div className="bg-[#EBF2FA] rounded-md p-8 border-2 border-blue-400">
          <h2 className="text-lg font-bold mb-6 inline-block border-b-2 border-yellow-400 pb-1">Car Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <label className="block text-sm font-semibold mb-1">VIN*</label>
              <input
                type="text"
                {...register("vin")}
                className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 ${errors.vin ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.vin && <p className="text-red-500 text-xs mt-1">{errors.vin.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Year*</label>
              <select {...register("year")} className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 bg-white ${errors.year ? 'border-red-500' : 'border-gray-300'}`}>
                <option value="">Select Year</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
              </select>
              {errors.year && <p className="text-red-500 text-xs mt-1">{errors.year.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Make*</label>
              <select {...register("make")} className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 bg-white ${errors.make ? 'border-red-500' : 'border-gray-300'}`}>
                <option value="">Select Make</option>
                <option value="Audi">Audi</option>
                <option value="BMW">BMW</option>
                <option value="Mercedes">Mercedes</option>
                <option value="Toyota">Toyota</option>
                <option value="Honda">Honda</option>
              </select>
              {errors.make && <p className="text-red-500 text-xs mt-1">{errors.make.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Model*</label>
              <select {...register("model")} className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 bg-white ${errors.model ? 'border-red-500' : 'border-gray-300'}`}>
                <option value="">All Models</option>
                <option value="Q3">Q3</option>
                <option value="A4">A4</option>
                <option value="X5">X5</option>
                <option value="C-Class">C-Class</option>
                <option value="Camry">Camry</option>
              </select>
              {errors.model && <p className="text-red-500 text-xs mt-1">{errors.model.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Mileage (in miles)*</label>
              <input
                type="number"
                {...register("mileage")}
                className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 ${errors.mileage ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.mileage && <p className="text-red-500 text-xs mt-1">{errors.mileage.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Engine size</label>
              <select {...register("engineSize")} className="w-full p-2.5 border border-gray-300 rounded-sm outline-none focus:border-blue-500 bg-white">
                <option value="">Select</option>
                <option value="2.0L">2.0L</option>
                <option value="3.0L">3.0L</option>
                <option value="V8">V8</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Paint*</label>
              <select {...register("paint")} className={`w-full p-2.5 border rounded-sm outline-none focus:border-blue-500 bg-white ${errors.paint ? 'border-red-500' : 'border-gray-300'}`}>
                <option value="">Select</option>
                <option value="Black">Black</option>
                <option value="White">White</option>
                <option value="Silver">Silver</option>
                <option value="Red">Red</option>
              </select>
              {errors.paint && <p className="text-red-500 text-xs mt-1">{errors.paint.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Has GCC Specs</label>
              <select {...register("hasGccSpecs")} className="w-full p-2.5 border border-gray-300 rounded-sm outline-none focus:border-blue-500 bg-white">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-1">Noteworthy options/features</label>
              <textarea
                {...register("features")}
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-sm outline-none focus:border-blue-500"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Accident History</label>
              <select {...register("accidentHistory")} className="w-full p-2.5 border border-gray-300 rounded-sm outline-none focus:border-blue-500 bg-white">
                <option value="">Select</option>
                <option value="None">None</option>
                <option value="Minor">Minor</option>
                <option value="Major">Major</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Full Service History</label>
              <select {...register("serviceHistory")} className="w-full p-2.5 border border-gray-300 rounded-sm outline-none focus:border-blue-500 bg-white">
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Partial">Partial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Has the car been modified?</label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setValue("isModified", "Completely stock")}
                  className={`px-6 py-2 text-sm font-medium border rounded-md transition-colors ${isModified === "Completely stock" ? "bg-white border-gray-400 shadow-sm" : "bg-transparent border-gray-300 text-gray-600"}`}
                >
                  Completely stock
                </button>
                <button
                  type="button"
                  onClick={() => setValue("isModified", "Modified")}
                  className={`px-6 py-2 text-sm font-medium border rounded-md transition-colors ${isModified === "Modified" ? "bg-white border-gray-400 shadow-sm" : "bg-transparent border-gray-300 text-gray-600"}`}
                >
                  Modified
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Max Bid*</label>
              <div className="flex border rounded-sm bg-white focus-within:border-blue-500">
                <span className="p-2.5 text-gray-500 border-r border-gray-300">$</span>
                <input
                  type="number"
                  {...register("maxBid")}
                  className={`w-full p-2.5 outline-none ${errors.maxBid ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.maxBid && <p className="text-red-500 text-xs mt-1">{errors.maxBid.message}</p>}
            </div>

            <div className="md:col-span-2 mt-4">
              <label className="block text-sm font-semibold mb-2">Upload Photos</label>
              <div className="relative inline-block">
                <button type="button" className="px-6 py-2 text-sm font-medium border border-gray-400 text-[#2E3D83] bg-white rounded-md shadow-sm hover:bg-gray-50">
                  Add Photos
                </button>
                <input
                  type="file"
                  {...register("photo")}
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              {photo && photo.length > 0 && (
                <span className="ml-3 text-sm text-green-600 font-medium">1 file selected</span>
              )}
              {errors.photo && <p className="text-red-500 text-xs mt-1">{errors.photo.message as string}</p>}
            </div>

            <div className="md:col-span-2 mt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#313c7a] hover:bg-[#262f5e] text-white font-bold py-3 px-10 rounded-sm shadow-sm transition-colors disabled:opacity-50"
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
