import React from "react";
import SkillItem from "./SkillItem";
import {
  SiHtml5,
  SiBootstrap,
  SiLess,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiReactrouter,
  SiOpenapiinitiative,
  SiSocketdotio,
  SiAxios,
  SiMui,
  SiTailwindcss,
  SiShadcnui,
  SiStyledcomponents,
  SiApacheecharts,
  SiGit,
  SiCss,
} from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "HTML", icon: SiHtml5 },
    { name: "CSS", icon: SiCss },
    { name: "Bootstrap", icon: SiBootstrap },
    { name: "Less", icon: SiLess },
    { name: "JavaScript", icon: SiJavascript },
    { name: "TypeScript", icon: SiTypescript },
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Redux / Redux Toolkit", icon: SiRedux },
    { name: "React Router", icon: SiReactrouter },
    { name: "REST API", icon: SiOpenapiinitiative },
    { name: "WebSocket API", icon: SiSocketdotio },
    { name: "Axios", icon: SiAxios },
    { name: "MUI", icon: SiMui },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Shadcn UI", icon: SiShadcnui },
    { name: "Styled Components", icon: SiStyledcomponents },
    { name: "ECharts", icon: SiApacheecharts },
    { name: "Version Control - Git", icon: SiGit },
  ];
  return (
    <section
      id="skills"
      //  className="min-h-dvh px-6 py-20"

      className="min-h-dvh px-6 py-20 bg-center bg-no-repeat bg-cover flex items-center"
      style={{
        backgroundImage: "url('/images/sky.jpg')",
      }}
    >
      <div data-aos="fade-right" className="max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-silver">
          WHAT I WORK WITH{" "}
          <span className="inline-block h-px w-40 bg-gradient-to-r from-[#8171F5] to-transparent" />
        </div>
        <div className="mt-6 text-5xl font-bold text-white">
          My{" "}
          <span className="text-primary bg-gradient-to-r from-[#8171F5] to-[#668FEF] bg-clip-text text-transparent">
            Skills.
          </span>
        </div>
        <div className="grid grid-cols-4 gap-4 max-w-5xl mx-auto mt-10">
          {skills.map((item, index) => (
            <div
              // data-aos="fade-right"
              data-aos={`${index % 2 === 0 ? "fade-left" : "fade-right"}`}
              // data-aos={
              //   ["fade-left", "fade-right", "fade-up", "fade-down"][index % 4]
              // }
              // data-aos={
              //   ["fade-left", "fade-right", "fade-up", "fade-down"][
              //     Math.floor(Math.random() * 4)
              //   ]
              // }
              key={item.name}
            >
              <SkillItem icon={item.icon} size={20} name={item.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
