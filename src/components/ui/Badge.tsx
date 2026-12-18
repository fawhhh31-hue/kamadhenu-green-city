import React from "react";

type BadgeTone = "sage" | "sandstone" | "terracotta" | "forest" | "gold" | "ivory";

interface BadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

const toneStyles: Record<BadgeTone, string> = {
  sage: "bg-[#A6AD96]/25 text-[#292720] border-[#A6AD96]/50",
  sandstone: "bg-[#D8C7AC]/65 text-[#292720] border-[#B69A68]/30",
  terracotta: "bg-[#B87559] text-[#F4F0E6] border-[#B87559]",
  forest: "bg-[#34483B] text-[#F4F0E6] border-[#34483B]",
  gold: "bg-[#B69A68]/20 text-[#292720] border-[#B69A68]/55",
  ivory: "bg-[#F4F0E6]/92 text-[#292720] border-[#D8C7AC]",
};

export function Badge({ tone = "sandstone", children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-sans font-medium tracking-wide ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
