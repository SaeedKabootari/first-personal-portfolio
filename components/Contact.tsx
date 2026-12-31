import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
const Contact = () => {
  const contacts = [
    {
      name: "Email",
      description: "Drop me a message",
      label: "Contact",
      icon: Mail,
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=saeedkabootari@gmail.com",
    },
    {
      name: "LinkedIn",
      description: "Let's connect",
      label: "Profile",
      icon: FaLinkedinIn,
      link: "https://www.linkedin.com/in/saeed-kabootari-00968921b/",
    },
    {
      name: "GitHub",
      description: "Explore my work",
      label: "Projects",
      icon: FaGithub,
      link: "https://github.com/SaeedKabootari",
    },
  ];
  return (
    <section
      id="contact"
      className="min-h-dvh px-6 pt-7 xl:pt-10 2xl:pt-20 flex flex-col bg-center bg-no-repeat bg-cover"
      style={{
        backgroundImage: "url('/images/sky.jpg')",
      }}
    >
      <div>
        <div className="max-w-7xl mx-auto mt-7 xl:mt-15 2xl:mt-30 w-full">
          <div data-aos="fade-right">
            {" "}
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-silver">
              GET IN TOUCH{" "}
              <span className="inline-block h-px w-40 bg-gradient-to-r from-[#8171F5] to-transparent" />
            </div>
            <div className="mt-6 text-5xl font-bold text-white">
              Let's{" "}
              <span className="text-primary bg-gradient-to-r from-[#8171F5] to-[#668FEF] bg-clip-text text-transparent">
                Talk.
              </span>
            </div>
            <div className="mt-5 max-w-lg text-text-secondary leading-6">
              I'm open to new opportunities and interesting collaborations. Feel
              free to get in touch.
            </div>
          </div>
          <div
            data-aos="fade-up"
            className="grid grid-cols-3 gap-5 max-w-5xl mx-auto mt-12"
          >
            {contacts.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.link}
                  target={item.name === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex flex-col gap-3 rounded-xl border border-[#343945]/80 bg-[#1A1E24]/70 p-5 text-silver transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary hover:bg-[#22212F] hover:shadow-[0_0_16px_rgba(129,113,245,0.18)]"
                >
                  <Icon size={28} className="text-primary" />
                  <span className="text-sm text-text-secondary">
                    {item.description}
                  </span>
                  <span className="mt-2 flex items-center gap-1 text-sm text-silver">
                    {item.label}
                    <ArrowUpRight size={16} className="text-primary" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <footer className="text-text-secondary text-xs mt-auto">
        <div className="flex items-center justify-between py-3">
          <span className="text-silver font-semibold">SAEED.</span>
          <span>© 2026 All rights reserved.</span>
        </div>
        <p className="text-center border-t border-[#343945]/80 py-3">
          Designed & Built with ❤️ by Saeed.
        </p>
      </footer>
    </section>
  );
};

export default Contact;
