"use client";

import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { useRouter } from "next/navigation";
import { Calendar28 } from "@/components/ui/datepicker";

interface Place {
  properties: {
    formatted: string;
    lat: number;
    lon: number;
  };
}

export default function CreateTrip() {
  const [query, setQuery] = useState("");
  const [places, setPlaces] = useState<Place[]>([]);
  const [error, setError] = useState("");
  const [StartselectedDate, setStartSelectedDate] = React.useState<Date | undefined>(
    new Date()
  );
  const [endSelectedDate, setEndSelectedDate] = React.useState<Date | undefined>(
    new Date()
  );
  const [whereAndWhen, setWhereAndWhen] = useState({
    destination: "",
    startDate: new Date(),
    endDate: new Date(),
    tripmates: [],
  });

  const router = useRouter()

  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (query.length < 2) {
        setPlaces([]);
        return;
      }

      try {
        const res = await fetch(
          `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
            query
          )}&apiKey=${process.env.NEXT_PUBLIC_GEOAPIFY_KEY}`
        );

        const data = await res.json();
        setPlaces(data.features || []);


        if (data.features && data.features.length > 0) {
          const first = data.features[0];

          const selected = {
            name: first.properties.formatted,
            long: first.properties.lon,
            lat: first.properties.lat,
          };
        

          localStorage.setItem("tripDestinationCoords", JSON.stringify(selected))
        }

        } catch (error) {
          console.error("Error fetching places:", error);
        }
      }, 300);

    return () => clearTimeout(timeout);
  }, [query]);


  const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        when: "beforeChildren", // Animate container before its children
        staggerChildren: 0.1, // Stagger the animation of children
      },
    },
  };

  // Variants for the items inside the form (staggered effect)
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  // Variants for the left panel
  const leftPanelVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const handleSubmit = () => {
    console.log(whereAndWhen)
  };

  const handleDateChange = (date: Date) => {
    setStartSelectedDate(date);
    setEndSelectedDate(date)
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center py-20 px-4">
      <motion.div
        className="w-full max-w-3xl bg-[#171717] rounded-2xl shadow-xl border border-gray-700 overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="md:flex">
          {/* Left Panel */}
          <motion.div
            className="hidden md:block md:w-1/3 bg-gradient-to-b from-black to-gray-800 p-8"
            variants={leftPanelVariants}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-white">
                <h3 className="text-2xl font-bold">CostMyTrip</h3>
                <p className="mt-2 text-sm opacity-90">
                  Build your trip in seconds — share with friends & save guides.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Panel (Form) */}
          <div className="w-full md:w-2/3 p-8">
            <motion.h1
              className="text-2xl md:text-3xl font-extrabold text-white text-center md:text-left"
              variants={itemVariants}
            >
              Plan a new trip
            </motion.h1>
            <motion.p
              className="mt-2 text-sm text-gray-300 text-center md:text-left"
              variants={itemVariants}
            >
              Quick start — enter destination and optional dates. Invite friends
              if you'd like.
            </motion.p>
            <form onSubmit={(e) => {
              e.preventDefault()
              handleSubmit()
              router.push('/select-route')
            }}>
              <div className="mt-6 space-y-4 relative">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Where to?
                  </label>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Paris, Hawaii, Japan"
                    className="w-full rounded-lg border-gray-600 bg-gray-800 text-white px-4 py-3 text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />

                  {places.length > 0 && (
                    <ul className="absolute z-50 top-20 mt-2 w-full bg-[#1a1b1f] border border-[#2d2d2d] rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {places.map((p, i) => (
                        <li
                          key={i}
                          className="p-3 text-sm text-white hover:bg-[#2a2b30] cursor-pointer transition-colors"
                          onClick={() => {
                            setQuery(p.properties.formatted);
                            setWhereAndWhen((prev) => ({
                              ...prev,
                              destination: p.properties.formatted,
                            }));
                            setPlaces([]);
                          }}
                        >
                          {p.properties.formatted}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Dates (optional)
                  </label>
                  <div className="flex gap-3 items-center">
                    <div className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-400 mb-1">Start</div>
                      <Calendar28
                        value={StartselectedDate}
                        onChange={(date) => {
                          handleDateChange(date); // call first function with date
                          if (date) {
                            // check that date is not undefined
                            setWhereAndWhen((prev) => ({
                              ...prev,
                              startDate: date, // update only the date in state
                            }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-400 mb-1">End</div>
                      <Calendar28
                        value={endSelectedDate}
                        onChange={(date) => {
                          handleDateChange(date)
                          setWhereAndWhen((prev) => ({
                            ...prev,
                            endDate: date
                          }))
                        }}
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center justify-between text-sm"
                  variants={itemVariants}
                >
                  <button className="flex items-center gap-3 text-indigo-400 hover:text-indigo-300">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-500/20 text-indigo-400">
                      +
                    </span>
                    Invite tripmates
                  </button>

                  <div className="flex items-center gap-3 text-gray-400">
                    <svg
                      className="w-5 h-5 text-gray-300"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 12a5 5 0 100-10 5 5 0 000 10z" />
                      <path d="M2 22a8 8 0 0116 0H2z" />
                    </svg>
                    <span className="text-gray-300">Friends</span>
                    <svg
                      className="w-4 h-4 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M5.23 7.21a.75.75 0 011.06-.02L10 10.67l3.71-3.48a.75.75 0 111.04 1.08l-4.25 4a.75.75 0 01-1.04 0l-4.29-4a.75.75 0 01-.02-1.06z" />
                    </svg>
                  </div>
                </motion.div>
              </div>

              <motion.div
                className="mt-8 flex flex-col items-center md:items-start"
                variants={itemVariants}
              >

                <motion.button type="submit" className="inline-flex items-center gap-3 rounded-full px-8 py-3 bg-gradient-to-r from-gray-600 to-black text-white font-semibold shadow-lg hover:shadow-gray-500/40">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M5 12h14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  Start Estimite
                </motion.button>


                <a
                  className="mt-4 text-sm text-gray-500 hover:underline"
                  href="#"
                >
                  Or write a new guide
                </a>
              </motion.div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
