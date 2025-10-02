"use client";
import { stat } from "fs";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: session, status } = useSession();

 console.log(session?.user.provider)
  
  return <div>
    {session ?
        <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="fixed top-5 right-5 z-50 rounded-2xl bg-white shadow-lg p-4 border border-gray-200"
    >
      <p className="text-sm text-gray-700">
        You signed up with {session?.user?.provider}.  
        Set a password so you can log in with email too.
      </p>
      
      <a
        href="/set-password"
        className="mt-2 inline-block text-blue-600 text-sm font-medium hover:underline"
      >
        Set password →
      </a>
    </motion.div>
    : 
    " "
}
  </div>;
    
}
