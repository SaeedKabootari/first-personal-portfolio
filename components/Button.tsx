import React from "react";

interface Props {
  type?: "button" | "submit";
  name?: string;
  onClick?: () => void;
  id?: string;
  icon?: React.ReactNode;
  iconPosition?: "right" | "left";
  className?: string;
  disabled?: boolean;
  size?: "xl" | "md" | "sm";
}
const Button = ({
  type = "button",
  name,
  icon,
  iconPosition,
  className,
  disabled,
  size = "md",
  onClick,
}: Props) => {
  const sizeClasses = {
    sm: "px-4 py-3 text-sm",
    md: "px-5 py-3 text-base",
    xl: "px-8 py-4 text-lg",
  };
  return (
    <button
      onClick={onClick}
      className={`${className} ${sizeClasses[size]} cursor-pointer border-1 border-solid rounded-full flex justify-center items-center gap-2`}
      type={type}
      disabled={disabled}
    >
      {icon && iconPosition === "left" && icon}
      {name}
      {icon && iconPosition === "right" && icon}
    </button>
  );
};

export default Button;
