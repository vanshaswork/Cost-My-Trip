"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Bus, Plane, Train, Fuel } from "lucide-react";
import { useRouter } from "next/navigation";

interface TransportInfo {
  transport: string;
  fuel: string;
  mil: number;
  govt: string;
}

export default function VehicleSelection() {
  const [transportType, setTransportType] = useState<"govt" | "private" | null>(
    null
  );
  const [fuelType, setFuelType] = useState("");
  const [avgMileage, setAvgMileage] = useState("");
  const [govtMode, setGovtMode] = useState("");
  const [transpotaionInfo, setTranspotaionInfo] = useState<TransportInfo>({
    transport: "",
    fuel: "",
    mil: 0,
    govt: "",
  });

  const router = useRouter()

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0e14] text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl rounded-2xl bg-[#14161b] border border-gray-800 shadow-lg overflow-hidden"
      >
        {/* Header */}
        <div className="p-8 border-b border-gray-800">
          <h1 className="text-3xl font-bold mb-2">How are you traveling?</h1>
          <p className="text-gray-400 text-sm">
            Select your transport type to estimate trip cost accurately.
          </p>
        </div>

        {/* Transport type selection */}
        <form onSubmit={(e)=>{
          e.preventDefault()
          router.push('/foodprefrence')
          console.log(transpotaionInfo)

        }}>
          <div className="p-8 flex flex-col gap-6">
            <div className="flex justify-center gap-6">
              <motion.button
              type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setTransportType("private");
                  setTranspotaionInfo((prev) => ({
                    ...prev,
                    transport: "private",
                  }));
                }}
                className={`px-6 py-4 flex items-center gap-3 rounded-xl border transition-all ${
                  transportType === "private"
                    ? "bg-blue-600 border-blue-500"
                    : "bg-[#1b1e25] border-gray-700 hover:border-gray-500"
                }`}
              >
                <Car size={20} />
                Private Vehicle
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setTransportType("govt");
                  setTranspotaionInfo((prev) => ({
                    ...prev,
                    transport: "govt",
                  }));
                }}
                className={`px-6 py-4 flex items-center gap-3 rounded-xl border transition-all ${
                  transportType === "govt"
                    ? "bg-blue-600 border-blue-500"
                    : "bg-[#1b1e25] border-gray-700 hover:border-gray-500"
                }`}
              >
                <Bus size={20} />
                Public Transport
              </motion.button>
            </div>

            {/* Animated Conditional Sections */}
            <AnimatePresence mode="wait">
              {transportType === "private" && (
                <motion.div
                  key="private"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-5 mt-4"
                >
                  <h2 className="text-lg font-semibold">
                    Private Vehicle Details
                  </h2>

                  <div className="flex flex-wrap gap-3">
                    {["Petrol", "Diesel", "CNG", "EV", "Rental"].map((fuel) => (
                      <motion.button
                        type="button"
                        key={fuel}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setFuelType(fuel);
                          setTranspotaionInfo((prev) => ({
                            ...prev,
                            fuel: fuel,
                          }));
                        }}
                        className={`px-5 py-3 rounded-lg border ${
                          fuelType === fuel
                            ? "bg-blue-600 border-blue-500"
                            : "bg-[#1b1e25] border-gray-700 hover:border-gray-500"
                        }`}
                      >
                        <Fuel size={16} className="inline mr-2" />
                        {fuel}
                      </motion.button>
                    ))}
                  </div>

                  {fuelType && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3"
                    >
                      <label className="text-sm text-gray-400 mb-1 block">
                        Vehicle Average (km/l or km/charge)
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 15"
                        value={avgMileage}
                        onChange={(e) => {
                          setAvgMileage(e.target.value);
                          setTranspotaionInfo((prev) => ({
                            ...prev,
                            mil: Number(e.target.value)
                          }));
                        }}
                        className="w-full px-4 py-2 bg-[#1b1e25] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </motion.div>
                  )}
                </motion.div>
              )}

              {transportType === "govt" && (
                <motion.div
                  key="govt"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-5 mt-4"
                >
                  <h2 className="text-lg font-semibold">
                    Select Public Transport Mode
                  </h2>

                  <div className="flex flex-wrap gap-3">
                    {[
                      { name: "Flight", icon: Plane },
                      { name: "Train", icon: Train },
                      { name: "Bus", icon: Bus },
                    ].map((mode) => (
                      <motion.button
                      type="button"
                        key={mode.name}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setGovtMode(mode.name);
                          setTranspotaionInfo((prev) => ({
                            ...prev,
                            govt: mode.name,
                          }));
                        }}
                        className={`px-5 py-3 rounded-lg border flex items-center gap-2 ${
                          govtMode === mode.name
                            ? "bg-blue-600 border-blue-500"
                            : "bg-[#1b1e25] border-gray-700 hover:border-gray-500"
                        }`}
                      >
                        <mode.icon size={16} />
                        {mode.name}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Continue Button */}
            {transportType && (

                <motion.button
                type="submit"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl font-medium hover:opacity-90 transition"
                >
                  Continue →
                </motion.button>
            
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
}
