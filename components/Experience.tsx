import React from "react";
const experiences = [
  {
    role: "Front-end Developer",
    company: "Datall Company",
    period: "Dec 2024 – Mar 2026",
    duration: "1 yr 3 mo",
    location: "Tehran",
    points: [
      "Built multiple admin panels with React + MUI and Next.js + Drizzle + Shadcn",
      "Developed industrial monitoring dashboards using React, ECharts and GoJS",
      "Created an AI assistant & real-time chatbot with React, Tailwind and WebSocket",
      "Focused on clean architecture, reusable components and responsive UX",
    ],
  },
  {
    role: "Front-end Developer",
    company: "Zarrin Kelid Iranian Holding",
    period: "Jun 2023 – Jun 2024",
    duration: "1 yr",
    location: "Tehran",
    points: [
      "Developed a team-based exhibition platform with Next.js Pages Router",
      "Built a full e-commerce experience using Next.js App Router",
      "Collaborated closely with design and backend teams for seamless delivery",
    ],
  },
  {
    role: "Front-end Developer",
    company: "Ravan Ertebat Company",
    period: "Sep 2022 – Mar 2023",
    duration: "6 mo",
    location: "Tehran",
    points: [
      "Developed e-commerce interfaces with HTML, CSS, Bootstrap and Less",
      "Focused on clean, responsive and maintainable UI",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-dvh px-6 py-7 xl:py-10 2xl:py-20 bg-center bg-no-repeat bg-cover"
      style={{
        backgroundImage: "url('/images/sky.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto mt-6 xl:mt-8 2xl:mt-15 flex">
        {/* left */}
        <div data-aos="fade-right" className="w-[45%] sticky top-28 self-start">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-silver">
            MY JOURNEY{" "}
            <span className="inline-block h-px w-28 bg-gradient-to-r from-[#8171F5] to-transparent" />
          </div>
          <div className="mt-6 text-5xl font-bold text-white leading-tight">
            Work{" "}
            <span className="text-primary bg-gradient-to-r from-[#8171F5] to-[#668FEF] bg-clip-text text-transparent">
              Experience.
            </span>
          </div>
          <div className="mt-5 max-w-lg text-text-secondary leading-6">
            A look at my professional journey, the teams I've worked with, and
            the projects I've helped build.
          </div>
        </div>
        {/* right */}
        <div
          data-aos="fade-left"
          className="flex flex-col gap-7 2xl:gap-10 w-[55%] relative"
        >
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#8171F5]/50 via-[#8171F5]/20 to-transparent"></div>
          {experiences.map((item, index) => (
            <div
              key={item.company}
              className="flex flex-col gap-1 relative pl-10"
            >
              <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-[#8171F5] bg-[#0B0F14] shadow-[0_0_12px_rgba(129,113,245,0.4)]"></div>
              <span className="flex items-baseline gap-3">
                <span className="text-lg text-white font-semibold leading-7">
                  {item.company}
                </span>
                <span className="text-sm text-primary/90 leading-6">
                  {item.role}
                </span>
              </span>
              <span className="flex items-center gap-3 leading-5">
                <span className="text-sm text-silver">{item.period}</span>
                <span className="text-silver/40">·</span>
                <span className="text-sm text-silver">{item.duration}</span>
                <span className="text-silver/40">·</span>
                <span className="text-sm text-silver">{item.location}</span>
              </span>
              <ul className="mt-4 ml-4 space-y-2">
                {item.points.map((item, index) => (
                  <li
                    className="list-disc marker:text-[#8171F5]/70 text-sm text-text-secondary leading-relaxed"
                    key={index}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
