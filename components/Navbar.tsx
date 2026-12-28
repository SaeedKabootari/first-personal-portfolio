"use client";
import React, { useState } from "react";

function Navbar() {
  const [activeLink, setActiveLink] = useState("about");
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="flex flex-row w-full items-center justify-between border-2 border-solid border-[#3A4654]/80 rounded-full  px-9 bg-[#0B0F14]/60 backdrop-blur-xl">
      <h1>
        SAEED<span className="text-primary font-bold">.</span>
      </h1>
      <nav className="flex gap-2 text-text-secondary">
        {navItems.map((item, index) => (
          <a
          key={item.id}
            href={`#${item.id}`}
            onClick={()=>setActiveLink(item.id)}
            className={`relative py-3 group text-sm transition-colors duration-300 ${activeLink === item.id ? 'text-white' : 'text-text-secondary hover:text-white'}`}
          >
            {item.label}
            <span className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-primary transition-all duration-300 ${activeLink === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}/>
          </a>
        ))}
      </nav>
      <div></div>
    </div>
  );
}

export default Navbar;
