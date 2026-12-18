import React from "react";

interface DividerProps {
  withLeaf?: boolean;
  className?: string;
}

export function Divider({ withLeaf = false, className = "" }: DividerProps) {
  if (!withLeaf) {
    return <hr className={`border-0 h-px bg-[#D8C7AC]/75 ${className}`} />;
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="h-px flex-1 bg-[#D8C7AC]/80" />
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-[#B69A68] shrink-0"
      >
        <path
          d="M12 21C12 21 5 15.5 5 9.5C5 5.5 8.5 3 12 3C15.5 3 19 5.5 19 9.5C19 15.5 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M12 3V21M12 10L16 7.5M12 14L8 11.5"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>
      <div className="h-px flex-1 bg-[#D8C7AC]/80" />
    </div>
  );
}
