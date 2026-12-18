"use client";

import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "terracotta" | "gold" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = BaseButtonProps & {
  href: string;
  target?: string;
  rel?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#34483B] text-[#F4F0E6] border border-[#34483B] hover:bg-[#495744] hover:border-[#495744] shadow-sm",
  secondary:
    "bg-[#F4F0E6] text-[#292720] border border-[#495744]/40 hover:border-[#34483B] hover:bg-[#E6DCCB]/60",
  terracotta:
    "bg-[#B87559] text-[#F4F0E6] border border-[#B87559] hover:bg-[#a36348] hover:border-[#a36348] shadow-sm",
  gold:
    "bg-[#B69A68] text-[#292720] border border-[#B69A68] hover:bg-[#a48857] hover:border-[#a48857] shadow-sm",
  ghost:
    "bg-transparent text-[#292720] border border-transparent hover:bg-[#E6DCCB]/60",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm rounded-full gap-1.5",
  md: "h-11 px-6 text-sm rounded-full gap-2",
  lg: "h-13 px-8 text-base rounded-full gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps | LinkButtonProps) {
  const base =
    "inline-flex items-center justify-center font-sans font-medium tracking-[0.01em] transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] whitespace-nowrap";
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
