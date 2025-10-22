import { ReactNode } from "react";

const Button = ({
  children,
  size = "md",
  variant = "primary",
  startIcon,
  endIcon,
  onClick,
  className = "",
  disabled = false,
}) => {
  // Size Classes
  const sizeClasses = {
    sm: "px-4 py-3 text-sm",
    md: "px-5 py-3.5 text-sm",
  };

  // Variant Classes
  const variantClasses = {
    primary:
      "bg-[#255285] text-white shadow-theme-xs hover:bg-[#5CA9FF] disabled:bg-[#D2D2D2]",
    outline:
      "bg-white  ring-1 ring-inset ring-[#5CA9FF] text-black dark:text-white bg-transparent dark:bg-transparent ",
    secondary:
      "bg-[#5CA9FF] text-white shadow-theme-xs hover:bg-[#255285] disabled:bg-[#D2D2D2]",
  };

  return (
    <button
      className={`inline-flex items-center cursor-pointer justify-center gap-2 rounded-lg transition ${className} ${
        sizeClasses[size]
      } ${variantClasses[variant]} ${
        disabled ? "cursor-not-allowed opacity-50" : ""
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {startIcon && <span className="flex items-center">{startIcon}</span>}
      {children}
      {endIcon && <span className="flex items-center">{endIcon}</span>}
    </button>
  );
};

export default Button;
