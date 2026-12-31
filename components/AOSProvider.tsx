"use client";

import React, { useEffect } from "react";
import AOS from "aos";

const AOSProvider = ({ children }: { children: React.ReactNode }) => {
useEffect(() => {
  const timer = setTimeout(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, 500);

  return () => clearTimeout(timer);
}, []);

  return <>{children}</>;
};

export default AOSProvider;