"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

import EducationSection from "./component/EductionSection";
import ContactButtons from "./component/ContactButtons";
import Navbar from "./component/Navbar";
import Loader from "./component/Loader";
import CloudBackground from "./component/CloudBackground";

/* -----------------------------
   Animated Word Component
------------------------------ */
function AnimatedWord({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [30, 0]);
  const scale = useTransform(progress, [start, end], [0.95, 1]);

  return (
    <motion.span
      style={{ opacity, y, scale }}
      className="inline-block mr-3 text-gray-700"
    >
      {word}
    </motion.span>
  );
}

/* -----------------------------
   Scroll Reveal Component
------------------------------ */
function RevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.2"],
  });
  const words = text.trim().split(/\s+/);

  return (
    <p ref={ref} className="text-3xl md:text-5xl font-semibold leading-[1.6]">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        return (
          <AnimatedWord key={i} word={word} progress={scrollYProgress} start={start} end={end} />
        );
      })}
    </p>
  );
}

/* -----------------------------
   Skills List
------------------------------ */
const SKILLS = [
  "AWS S3",
  "CloudFront",
  "EC2",
  "Next.js",
  "Tailwind CSS",
  "GitHub",
  "Linux",
  "HTML / CSS",
];

/* -----------------------------
   MAIN PAGE
------------------------------ */
export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <main className="relative overflow-hidden text-gray-900">

          {/* Background */}
          <CloudBackground />

          {/* Navbar */}
          <Navbar />

         {/* HERO */}
<section
  id="home"
  className="h-screen flex flex-col md:flex-row items-center px-6 md:px-20 lg:px-32 relative"
>
  {/* Left side: text */}
  <div className="md:w-1/2 flex flex-col justify-center items-start text-center md:text-left space-y-6 z-10">
    <motion.h1
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight"
    >
      Arosha <span className="text-sky-500">Bandara</span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="text-lg sm:text-xl md:text-2xl text-gray-600"
    >
      Self-Taught AWS Cloud Engineer
    </motion.p>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.7 }}
      className="text-md sm:text-lg md:text-xl text-gray-500"
    >
      Building scalable cloud systems with AWS
    </motion.p>
  </div>

  {/* Right side: background image */}
  <div className="md:w-1/2 relative flex justify-center md:justify-end mt-10 md:mt-0 z-0">
    <div
      className="w-80 h-80 sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem] rounded-full bg-gray-200 overflow-hidden relative"
      style={{
        backgroundImage: `url('/picture02.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Optional overlay for visual effect */}
      <div className="absolute inset-0 bg-black/20 rounded-full"></div>
    </div>
  </div>
</section>
          {/* ABOUT */}
          <section id="about" className="max-w-5xl mx-auto px-6 py-32 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">
              About <span className="text-sky-500">Me</span>
            </h2>
            <RevealText text="I am Arosha Bandara a passionate self taught AWS cloud learner from Sri Lanka. I love building real world cloud projects using AWS services like S3 CloudFront and EC2. My goal is to become a professional cloud engineer and work on scalable systems." />
          </section>

          {/* SKILLS */}
          <section id="skills" className="bg-white py-32 px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">
              My <span className="text-sky-500">Skills</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  className="px-6 py-3 bg-sky-50 text-sky-700 rounded-full text-lg font-medium shadow-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </section>

          {/* EDUCATION */}
          <section id="education">
            <EducationSection />
          </section>

          {/* PROJECTS */}
          <section id="projects" className="max-w-6xl mx-auto px-6 py-32 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">
              My <span className="text-sky-500">Projects</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-10">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="bg-white shadow-lg rounded-2xl p-8 text-left"
              >
                <h3 className="text-2xl font-bold mb-3">AWS Portfolio Website</h3>
                <p className="text-gray-600 text-lg">
                  Built with Next.js and deployed using AWS S3 + CloudFront CDN.
                </p>
              </motion.div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="bg-sky-50 py-32 text-center px-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">
              Get In <span className="text-sky-500">Touch</span>
            </h2>
            <ContactButtons />
          </section>

          {/* FOOTER */}
          <footer className="text-center py-10 text-gray-500">
            Built by Arosha Bandara • AWS Cloud Learner
          </footer>

        </main>
      )}
    </>
  );
}