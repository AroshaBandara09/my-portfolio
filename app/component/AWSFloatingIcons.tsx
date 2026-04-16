"use client";

import { motion } from "framer-motion";

const icons = [
  "☁️", // Cloud
  "⚡", // Compute
  "🗄️", // Storage
  "🌐", // Network
  "🔒", // Security
  "📦", // S3-like box
];

export default function AWSFloatingIcons() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      {icons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-20"
          initial={{
            x: Math.random() * 1000,
            y: Math.random() * 800,
          }}
          animate={{
            y: ["0%", "100%", "0%"],
            x: ["0%", "30%", "-20%", "0%"],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20 + i * 5,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {icon}
        </motion.div>
      ))}

    </div>
  );
}