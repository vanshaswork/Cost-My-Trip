"use client";

import { ReactEventHandler, useState } from "react";
import { motion, AnimatePresence, number } from "framer-motion";
import { Users, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactFormState } from "react-dom/client";

interface TripInfo {
  Triptype: string;
  adultsCount: number;
  childrenCount: number;
  friendCount: number;
}

export default function MemberSelection() {
  const [tripType, setTripType] = useState<"friends" | "family" | null>(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [friends, setFriends] = useState(2);
  const [tripInfo, setTripInfo] = useState<TripInfo>({
    Triptype: "",
    adultsCount: 0,
    childrenCount: 0,
    friendCount: 0,
  });

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement> ) => {
    e.preventDefault();
    router.push("/transportation");
    console.log(tripInfo);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-h-screen flex items-center justify-center bg-[#0b0c10] text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-[#121316] border border-[#1f2023] rounded-2xl shadow-xl w-full max-w-3xl grid md:grid-cols-2 overflow-hidden"
      >
        {/* LEFT PANEL */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center justify-center bg-gradient-to-b from-[#15161a] to-[#0b0c10] p-10"
        >
          <div className="text-center">
            <h2 className="text-3xl font-semibold">Trip Members</h2>
            <p className="text-gray-400 mt-2">
              Choose who’s coming with you — customize your trip for friends or
              family.
            </p>
          </div>
        </motion.div>

        {/* RIGHT PANEL */}
        <div className="p-10">
          <h3 className="text-2xl font-semibold mb-4">Select Trip Type</h3>
          <form onSubmit={handleSubmit}>
            {/* Trip Type Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-4 mb-6"
            >
              {/* Friends Trip */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setTripType("friends");
                  setTripInfo((prev) => ({
                    ...prev,
                    Triptype: "friends",
                  }));
                }}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm transition-all duration-300 ${
                  tripType === "friends"
                    ? "bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/20"
                    : "border-gray-600 hover:border-blue-500 hover:bg-[#1a1b1f]"
                }`}
              >
                <Users size={18} /> Friends Trip
              </motion.button>

              {/* Family Trip */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setTripType("family");
                  setTripInfo((prev) => ({
                    ...prev,
                    Triptype: "family",
                  }));
                }}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm transition-all duration-300 ${
                  tripType === "family"
                    ? "bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/20"
                    : "border-gray-600 hover:border-blue-500 hover:bg-[#1a1b1f]"
                }`}
              >
                <UserPlus size={18} /> Family Trip
              </motion.button>
            </motion.div>

            {/* Dynamic Fields */}
            <AnimatePresence mode="wait">
              {tripType === "family" && (
                <motion.div
                  key="family"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-gray-400 mb-2">Adults</label>
                    <input
                      type="number"
                      min={1}
                      value={adults}
                      onChange={(e) => {
                        setAdults(Number(e.target.value));
                        setTripInfo((prev) => ({
                          ...prev,
                          adultsCount: Number(e.target.value),
                        }));
                      }}
                      className="w-full p-2 rounded-lg bg-[#1a1b1f] border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-gray-400 mb-2">Children</label>
                    <input
                      type="number"
                      min={0}
                      value={children}
                      onChange={(e) => {
                        setChildren(Number(e.target.value));
                        setTripInfo((prev) => ({
                          ...prev,
                          childrenCount: Number(e.target.value),
                        }));
                      }}
                      className="w-full p-2 rounded-lg bg-[#1a1b1f] border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </motion.div>
                </motion.div>
              )}

              {tripType === "friends" && (
                <motion.div
                  key="friends"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-gray-400 mb-2">
                      Number of Friends
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={friends}
                      onChange={(e) => {
                        setFriends(Number(e.target.value));
                        setTripInfo((prev) => ({
                          ...prev,
                          friendCount: Number(e.target.value),
                        }));
                      }}
                      className="w-full p-2 rounded-lg bg-[#1a1b1f] border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Continue Button */}
            <AnimatePresence>
              {tripType && (
                <motion.button
                  type="submit"
                  key="continue"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="mt-8 w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-lg font-medium hover:opacity-90 transition hover:shadow-gray-500/40"
                >
                  Continue →
                </motion.button>
              )}
            </AnimatePresence>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
