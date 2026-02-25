import React from "react";

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
};

export function Input({ label, value, onChange, placeholder, inputMode }: InputProps) {
  return (
    <label className="grid gap-2">
      <span className="text-sm text-zinc-300">{label}</span>
      <input
        inputMode={inputMode ?? "decimal"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 rounded-xl border border-zinc-700 bg-zinc-950 px-3 text-zinc-50 outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-700"
      />
    </label>
  );
}
