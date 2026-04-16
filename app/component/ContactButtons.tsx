"use client";

import { motion } from "framer-motion";

export default function ContactButtons() {
  return (
    <div className="flex flex-col md:flex-row justify-center gap-6">

      {/* EMAIL */}
      <motion.a
        href="bandaraarosha29@gmail.com"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative overflow-hidden bg-sky-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
      >
        <span className="relative z-10">Email Me</span>

        <span className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition" />
      </motion.a>

      {/* GITHUB */}
      <motion.a
        href="https://github.com/AroshaBandara09"
        target="_blank"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative overflow-hidden bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
      >
        <span className="relative z-10">GitHub</span>

        <span className="absolute inset-0 bg-sky-500/20 opacity-0 hover:opacity-100 transition" />
      </motion.a>

      {/* LINKEDIN */}
      <motion.a
        href="https://www.linkedin.com/in/arosha-bandara-74b6563b2?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        target="_blank"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative overflow-hidden bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
      >
        <span className="relative z-10">LinkedIn</span>

        <span className="absolute inset-0 bg-sky-500/20 opacity-0 hover:opacity-100 transition" />
      </motion.a>

    </div>
  );
}