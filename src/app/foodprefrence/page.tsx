"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Coffee, Building2 } from "lucide-react";
import Link from "next/link";

export default function FoodPreference() {
  const [foodType, setFoodType] = useState("");
  const [FoodInfo, setFoodInfo] = useState("")

  const foodOptions = [
    { name: "Dhaba", icon: UtensilsCrossed },
    { name: "Restaurant", icon: Coffee },
    { name: "Hotel Dining", icon: Building2 },
  ];
  console.log(FoodInfo)

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0e14] text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl rounded-2xl bg-[#14161b] border border-gray-800 shadow-lg overflow-hidden"
      >
        {/* Header */}
        <div className="p-8 border-b border-gray-800">
          <h1 className="text-3xl font-bold mb-2">Food Preferences</h1>
          <p className="text-gray-400 text-sm">
            Tell us where you’d prefer to eat during your trip.
          </p>
        </div>

        {/* Food Selection */}
        <div className="p-8 flex flex-col gap-6">
          <div className="flex justify-center flex-wrap gap-6">
            {foodOptions.map((opt) => (
              <motion.button
                key={opt.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setFoodType(opt.name)
                  setFoodInfo(opt.name)
                }}
                className={`px-8 py-4 flex items-center gap-3 rounded-xl border transition-all ${
                  foodType === opt.name
                    ? "bg-blue-600 border-blue-500"
                    : "bg-[#1b1e25] border-gray-700 hover:border-gray-500"
                }`}
              >
                <opt.icon size={20} />
                {opt.name}
              </motion.button>
            ))}
          </div>

          {/* Continue Button */}
          {foodType && (
            <Link href={'/stayprefrence'}>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl font-medium hover:opacity-90 transition"
            >
              Continue →
            </motion.button>
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  );
}
