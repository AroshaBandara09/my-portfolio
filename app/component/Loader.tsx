"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const steps = [
  "Initializing Cloud Environment...",
  "Connecting to AWS S3...",
  "Deploying Static Assets...",
  "Configuring CloudFront CDN...",
  "Finalizing Deployment...",
];

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  // Progress animation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  // Step animation synced with progress
  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    return () => clearInterval(stepInterval);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed inset-0 flex flex-col items-center justify-center 
        bg-white/30 backdrop-blur-xl z-[9999]"
      >
        {/* Glass Card */}
        <div className="bg-white/60 backdrop-blur-2xl border border-white/40 shadow-xl rounded-2xl px-10 py-10 w-[360px] text-center">

          {/* Spinner */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-14 h-14 border-4 border-sky-500 border-t-transparent rounded-full mx-auto mb-6"
          />

          {/* Step Text */}
          <motion.p
            key={stepIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sky-700 font-medium text-sm mb-4"
          >
            {steps[stepIndex]}
          </motion.p>

          {/* Progress */}
          <div className="text-3xl font-bold text-sky-600 mb-4">
            {progress}%
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500 transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-xs text-gray-500 mt-4">
            Deploying Arosha Bandara Portfolio...
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}