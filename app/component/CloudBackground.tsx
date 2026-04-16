"use client";

import { motion } from "framer-motion";

export default function CloudBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-sky-50 to-white">

      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-72 h-72 bg-sky-200/30 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 80, 0],
          }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            top: `${i * 15}%`,
            left: `${i * 10}%`,
          }}
        />
      ))}

    </div>
  );
}