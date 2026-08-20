import React from "react";
import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "tertiary";
};

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const variantStyles = {
    primary: "bg-black text-white hover:bg-gray-800 active:bg-gray-900 shadow-sm hover:shadow-md",
    secondary: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 active:bg-gray-100",
    tertiary: "bg-transparent text-blue-600 hover:underline px-0 py-0 rounded-none",
  };

  return (
    <button className={cn(
      "cursor-pointer inline-flex items-center justify-center font-medium transition-all duration-200 ease-out",
      "focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2",
      "active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100",
      "min-h-[40px] px-4 py-2 rounded-lg text-sm sm:text-base",
      variantStyles[variant],
      className
    )}
    {...props}
    >
      {children}
    </button>
  );
}