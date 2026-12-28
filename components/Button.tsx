import React from "react";

interface Props {
  type?: "button" | "submit";
  name?: string;
  onClick?: () => void;
  id?: string;
  icon?: React.ComponentType;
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
  size= 'md',
  onClick,
}: Props) => {
  const Icon = icon;
  const  sizeClasses  = {
    sm: "px-3 py-2 text-sm",
    md: "px-5 py-3 text-base",
    xl: "px-8 py-4 text-lg",
  };
  return (
    <button onClick={onClick} className={`${className} ${sizeClasses[size]} cursor-pointer border-2 border-solid rounded-full`} type={type} disabled={disabled}>
      {Icon && iconPosition === "left" && <Icon />}
      {name}
      {Icon && iconPosition === "right" && <Icon />}
    </button>
  );
};

export default Button;
