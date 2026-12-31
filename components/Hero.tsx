"use client";

import React from "react";
import Button from "./Button";
import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import SocialLink from "./SocialLink";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-dvh px-6 py-20 bg-[center_65%] bg-no-repeat"
      style={{
        backgroundImage: "url('/images/hero-bg.png')",
      }}
    >
      <div data-aos="fade-right" className="max-w-7xl mx-auto mt-30">
        <div className="leading-8">
          {/* <div className="text-text-secondary/85 text-xs  flex items-center gap-3 tracking-[0.2em] ">
          FRONTEND DEVELOPER{" "}
          <span className="inline-block h-[1px] w-20 bg-gradient-to-r from-[#8171F5] to-[#668FEF]" />
        </div> */}
          <div  className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-silver">
            FRONTEND DEVELOPER
            <span className="inline-block h-px w-40 bg-gradient-to-r from-[#8171F5] to-transparent" />
          </div>
          <div className="mt-6 text-5xl font-bold text-white">
            Hi, I'm{" "}
            <span className="text-primary bg-gradient-to-r from-[#8171F5] to-[#668FEF] bg-clip-text text-transparent">
              Saeed.
            </span>
          </div>
          <div className="mt-4 text-3xl font-semibold text-[#C4C7D0]">
            I build modern web experiences.
          </div>
          <div className="mt-5 max-w-lg text-text-secondary leading-6">
            Crafting beautiful and performant web applications with a passion
            for clean code and great design.
          </div>
        </div>
        <div className="flex justify-start gap-5 mt-6">
          <Button
            name="View My Work"
            icon={<ArrowRight size={20} />}
            iconPosition="right"
            className="text-white bg-primary border-primary"
            size="sm"
            onClick={() =>
              document
                .getElementById("experience")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          />
          <Button
            name="Contact Me"
            icon={<Mail size={20} />}
            iconPosition="right"
            size="sm"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          />
        </div>
        <div className="flex justify-start items-center gap-4 mt-6">
          <SocialLink
            icon={FaGithub}
            size={22}
            link="https://github.com/SaeedKabootari"
          />
          <SocialLink
            icon={FaLinkedinIn}
            size={22}
            link="https://www.linkedin.com/in/saeed-kabootari-00968921b/"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
