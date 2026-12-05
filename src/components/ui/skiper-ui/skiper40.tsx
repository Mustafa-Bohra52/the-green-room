import React from "react";
import { cn } from "@/src/lib/utils";

/**
 * Skiper 40 Animated Link — React
 * Adapted from @skiper-ui/skiper40 for The Green Room
 * Styled with brand tokens: Antique Brass (#A9803E), Forest Green (#16261C)
 *
 * Attribution: Skiper UI (https://skiper-ui.com)
 * Author: @gurvinder-singh02
 */

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  href: string;
  className?: string;
  active?: boolean;
}

export const CssLink = ({ children, href, className, ...props }: LinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center text-sm font-medium tracking-wide transition-colors",
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[1.5px] before:w-full before:bg-[#A9803E] before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
};

export const Link001 = ({ children, href, className, ...props }: LinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center text-sm tracking-wide text-[#16261C] transition-colors hover:text-[#A9803E]",
        "before:pointer-events-none before:absolute before:bottom-[-2px] before:left-0 before:h-[1.5px] before:w-full before:bg-[#A9803E] before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
      {...props}
    >
      {children}
      <svg
        className="ml-1.5 size-3 -translate-y-0.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

export const Link002 = ({ children, href, className, ...props }: LinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center text-sm tracking-wide transition-colors",
        "before:pointer-events-none before:absolute before:bottom-[-2px] before:left-0 before:h-[2px] before:w-full before:bg-[#A9803E] before:content-['']",
        "before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
      {...props}
    >
      {children}
      <svg
        className="ml-1.5 size-3 translate-y-0.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

export const Link003 = ({ children, href, className, ...props }: LinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center text-sm tracking-wide transition-colors",
        "before:pointer-events-none before:absolute before:bottom-[-2px] before:left-0 before:h-[1.5px] before:w-full before:bg-[#A9803E] before:content-['']",
        "before:origin-center before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:scale-x-100",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
};

export const LinkBrassSweep = ({
  children,
  onClick,
  className,
  variant = "filled",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "filled" | "outline";
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300",
        variant === "filled"
          ? "bg-[#16261C] text-[#EFEAE0] hover:text-[#16261C]"
          : "border border-[#16261C] text-[#16261C] hover:border-[#A9803E] hover:text-[#16261C]",
        className
      )}
    >
      {/* Background sweep element */}
      <span
        className={cn(
          "absolute inset-0 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
          variant === "filled" ? "bg-[#A9803E]" : "bg-[#A9803E]/20"
        )}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};
