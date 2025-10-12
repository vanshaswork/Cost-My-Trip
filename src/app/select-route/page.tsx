"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Route as RouteIcon } from "lucide-react";
import dynamic from "next/dynamic";
const MapView = dynamic(() => import("@/components/mapview"), { ssr: false });


export default function ChooseRoutePage() {
  const [selectedRoute, setSelectedRoute] = useState<number | null>(null);

  // Temporary mock data
  const routes = [
    {
      id: 1,
      distance: "480 km",
      tollCost: "₹420",
      states: ["Delhi", "Haryana", "Punjab"],
      duration: "7h 30m",
    },
    {
      id: 2,
      distance: "510 km",
      tollCost: "₹350",
      states: ["Delhi", "UP", "Punjab"],
      duration: "8h 10m",
    },
    {
      id: 3,
      distance: "460 km",
      tollCost: "₹500",
      states: ["Delhi", "Haryana", "Chandigarh"],
      duration: "7h 00m",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b0c10] text-white flex flex-col md:flex-row">
      {/* LEFT SIDEBAR */}
      <motion.div
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-1/3 bg-[#121316] border-r border-[#1f2023] p-8 flex flex-col justify-center space-y-6"
      >
        <h2 className="text-3xl font-semibold mb-4 flex items-center gap-2 justify-center">
          <RouteIcon size={24} /> Choose Your Route
        </h2>

        <div className="flex flex-col gap-5">
          {routes.map((route, i) => (
            <motion.div
              key={route.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedRoute(i)}
              className={`p-5 rounded-xl cursor-pointer border text-center transition-all ${
                selectedRoute === i
                  ? "bg-[#1b1c20] border-gray-500 shadow-md shadow-black/40"
                  : "border-gray-700 hover:border-gray-500 hover:bg-[#16171a]"
              }`}
            >
              <h3 className="font-semibold text-lg mb-2">Route {i + 1}</h3>
              <p className="text-gray-300 text-sm">
                Distance: <span className="text-white">{route.distance}</span>
              </p>
              <p className="text-gray-300 text-sm">
                Duration: <span className="text-white">{route.duration}</span>
              </p>
              <p className="text-gray-300 text-sm">
                Toll Cost: <span className="text-white">{route.tollCost}</span>
              </p>
              <p className="text-gray-300 text-sm">
                States:{" "}
                <span className="text-white">{route.states.join(", ")}</span>
              </p>
            </motion.div>
          ))}
        </div>

        {selectedRoute !== null && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="mt-8 w-full py-3 bg-gradient-to-r from-gray-700 to-gray-900 rounded-full shadow-md font-medium hover:opacity-90"
          >
            Continue with Route {selectedRoute + 1} →
          </motion.button>
        )}
      </motion.div>

      {/* RIGHT PANEL (Map Placeholder) */}
      <motion.div
  className="flex-1 relative flex items-center justify-center bg-[#0f1014] p-10"
>
  <div className="w-full h-[500px] md:h-[600px] rounded-xl overflow-hidden">
    <MapView />
  </div>
</motion.div>

    </div>
  );
}
