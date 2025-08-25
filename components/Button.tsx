import { FC, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const Button: FC<ButtonProps> = ({ variant = "primary", children, ...props }) => {
  const baseStyle =
    "px-5 py-3 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 flex justify-center items-center";

  let variantStyle = "";

  if (variant === "primary") {
    variantStyle =
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-md";
  } else if (variant === "secondary") {
    variantStyle =
      "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400 shadow-sm";
  }

  return (
    <button className={`${baseStyle} ${variantStyle}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
