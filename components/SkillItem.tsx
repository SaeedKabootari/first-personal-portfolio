import React from "react";
interface Props {
  icon: React.ComponentType<{ size?: number }>;
  size: number;
  name: string;
}
const SkillItem = ({ icon, size, name }: Props) => {
  const Icon = icon;
  return (
    <div
      className="flex justify-center items-center gap-3 px-3 py-4 border border-[#343945] rounded-xl bg-[#1A1E24]  w-60 cursor-pointer transition-all duration-300 hover:border-primary hover:bg-[#22212F] hover:shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:-translate-y-1
    "
    >
      <Icon size={size} />
      {name}
    </div>
  );
};

export default SkillItem;
