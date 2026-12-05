import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/src/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "default" | "outline" | "brass" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variantStyles = {
      default:
        "bg-[#16261C] text-[#EFEAE0] hover:bg-[#1F3327] hover:text-[#A9803E] active:scale-[0.99] border border-transparent shadow-sm",
      brass:
        "bg-[#A9803E] text-white hover:bg-[#8F6A2E] active:scale-[0.99] shadow-sm",
      outline:
        "border border-[#16261C]/30 bg-transparent text-[#16261C] hover:bg-[#16261C] hover:text-[#EFEAE0] hover:border-[#16261C]",
      ghost:
        "bg-transparent text-[#16261C] hover:bg-[#16261C]/5 hover:text-[#16261C]",
      link: "text-[#16261C] underline-offset-4 hover:underline p-0 h-auto",
    }[variant];

    const sizeStyles = {
      default: "h-11 px-5 py-2.5 text-sm",
      sm: "h-9 px-3.5 text-xs",
      lg: "h-12 px-7 text-base font-medium",
      icon: "h-10 w-10 p-0 flex items-center justify-center",
    }[size];

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-sans font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9803E] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantStyles,
          sizeStyles,
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
