"use client";
import React, { useEffect, useState } from "react";

function Navbar() {
  const [activeLink, setActiveLink] = useState("home");
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];
  const sections = ["home", "about", "skills", "experience", "contact"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: "-200px 0px -200px 0px", threshold: 0 },
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.location.hash !== `#${activeLink}`) {
      window.history.replaceState(null, "", `#${activeLink}`);
    }
  }, [activeLink]);

  return (
    <div className="flex flex-row items-center justify-between border-2 border-solid border-[#3A4654]/80 rounded-full px-9 bg-[#0B0F14]/60 backdrop-blur-xl fixed top-4 inset-x-6 z-50">
      <h1 className="text-xl font-bold">
        SAEED<span className="text-primary font-bold">.</span>
      </h1>
      <nav className="flex gap-4 text-text-secondary">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveLink(item.id)}
            className={`text-base relative py-3 group text-sm transition-colors duration-300 ${activeLink === item.id ? "text-white" : "text-text-secondary hover:text-white"}`}
          >
            {item.label}
            <span
              className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-primary transition-all duration-300 ${activeLink === item.id ? "w-full" : "w-0 group-hover:w-full"}`}
            />
          </a>
        ))}
      </nav>
      <div></div>
    </div>
  );
}

export default Navbar;
