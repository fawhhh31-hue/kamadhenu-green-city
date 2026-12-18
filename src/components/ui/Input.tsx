import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-sans font-medium text-[#495744] tracking-wide"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`h-11 w-full rounded-xl bg-[#D8C7AC]/25 border border-[#495744]/20 px-4 text-sm text-[#292720] placeholder:text-[#292720]/45 transition-colors duration-200 focus:bg-[#FAF7F0] focus:border-[#34483B] focus:outline-none ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-[#B87559]">{error}</span>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export function Select({ label, className = "", id, children, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-sans font-medium text-[#495744] tracking-wide"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        className={`h-11 w-full rounded-xl bg-[#D8C7AC]/25 border border-[#495744]/20 px-4 text-sm text-[#292720] transition-colors duration-200 focus:bg-[#FAF7F0] focus:border-[#34483B] focus:outline-none cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className = "", id, ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-sans font-medium text-[#495744] tracking-wide"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`w-full rounded-xl bg-[#D8C7AC]/25 border border-[#495744]/20 p-4 text-sm text-[#292720] placeholder:text-[#292720]/45 transition-colors duration-200 focus:bg-[#FAF7F0] focus:border-[#34483B] focus:outline-none ${className}`}
        {...props}
      />
    </div>
  );
}
