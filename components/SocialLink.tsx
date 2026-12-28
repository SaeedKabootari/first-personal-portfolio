import React from "react";
interface Props {
  icon: React.ComponentType<{ size?: number }>;
  size: number;
  link: string;
}

const SocialLink = ({ icon, size, link }: Props) => {
  const Icon = icon;
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="border-1 border-solid border-white rounded-full p-2"
    >
      <Icon size={size} />
    </a>
  );
};

export default SocialLink;
