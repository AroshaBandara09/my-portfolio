"use client";

import { motion } from "framer-motion";

export default function EducationSection() {
  return (
    <section className="bg-white py-32 px-6 text-center">
      
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-16"
      >
        My <span className="text-sky-500">Education</span>
      </motion.h2>

      <div className="max-w-4xl mx-auto space-y-8">

        {/* Diploma */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-sky-50 p-8 rounded-2xl shadow-sm text-left"
        >
          <h3 className="text-2xl font-bold">
           HND in Software Engineering
          </h3>
          <p className="text-gray-600 mt-2">
            National Institute of Business Management (NIBM)
          </p>
          <p className="text-gray-500 mt-1">
            2024 – Present
          </p>
        </motion.div>

        {/* AWS Journey */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-sky-50 p-8 rounded-2xl shadow-sm text-left"
        >
          <h3 className="text-2xl font-bold">
            Self-Learning AWS Cloud Journey
          </h3>
          <p className="text-gray-600 mt-2">
            AWS S3, CloudFront, EC2, Next.js deployments
          </p>
          <p className="text-gray-500 mt-1">
            Ongoing
          </p>
        </motion.div>

      </div>
    </section>
  );
}