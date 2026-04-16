"use client";

import { useEffect, useState } from "react";

const sections = ["home", "about", "skills", "education", "projects", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");

  // Smooth scroll
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Active section tracking
  useEffect(() => {
    const handleScroll = () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-md z-50 border-b">
      <div className="flex justify-center gap-6 py-4 text-sm md:text-base font-medium">

        {sections.map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            className={`transition ${
              active === item
                ? "text-sky-600 font-bold"
                : "text-gray-600 hover:text-sky-500"
            }`}
          >
            {item.toUpperCase()}
          </button>
        ))}

      </div>
    </nav>
  );
}