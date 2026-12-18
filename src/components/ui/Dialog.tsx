"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function Dialog({ open, onClose, title, subtitle, children }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292720]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-[#F4F0E6] border border-[#D8C7AC] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 h-9 w-9 rounded-full flex items-center justify-center text-[#292720]/70 hover:bg-[#E6DCCB] hover:text-[#292720] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <h3 className="font-display text-2xl text-[#292720] pr-8">{title}</h3>
        {subtitle && (
          <p className="mt-1.5 text-sm text-[#292720]/70 font-sans">{subtitle}</p>
        )}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
