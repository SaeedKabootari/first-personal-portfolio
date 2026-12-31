import Image from "next/image";
import React from "react";
import { GraduationCap, Monitor, CodeXml } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      // className="min-h-dvh px-6 py-20"
      className="min-h-dvh px-6 py-20 bg-center bg-no-repeat bg-cover"
      style={{
        backgroundImage: "url('/images/sky.jpg')",
      }}
    >
      <div data-aos="fade-right"  className="max-w-7xl mx-auto mt-30">
        <div className="leading-8">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-silver">
            GET TO KNOW ME
            <span className="inline-block h-px w-70 bg-gradient-to-r from-[#8171F5] to-transparent" />
          </div>
          <div className="mt-6 text-5xl font-bold text-white">
            About{" "}
            <span className="text-primary bg-gradient-to-r from-[#8171F5] to-[#668FEF] bg-clip-text text-transparent">
              Me.
            </span>
          </div>
          {/* <div className="mt-4 text-3xl font-semibold text-[#C4C7D0]">
          I build modern web experiences.
        </div> */}
          <div className="mt-5 max-w-lg text-text-secondary leading-6">
            I'm a Frontend Developer, passionate about building modern,
            responsive, and user-friendly web applications.{" "}
          </div>
          <div className="mt-5 max-w-lg text-text-secondary leading-6">
            I enjoy turning ideas into functional interfaces, writing clean
            code, and continuously improving my skills.
          </div>
        </div>
        <div className="flex gap-9 mt-9">
          <div className="flex justify-center items-center gap-3">
            <Monitor size={28} className="text-primary" />
            <span className="text-silver text-sm">Creative UI</span>
          </div>
          <span className="h-9 w-px bg-silver/30" />
          <div className="flex justify-center items-center gap-3">
            <CodeXml size={28} className="text-primary" />
            <span className="text-silver text-sm">Clean Code</span>
          </div>
          <span className="h-9 w-px bg-silver/30" />
          <div className="flex justify-center items-center gap-3">
            <GraduationCap size={28} className="text-primary" />
            <span className="text-silver text-sm">Continuous Learning</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
