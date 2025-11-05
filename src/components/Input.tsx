import { InputProps } from "../types";

export function Input({ value, onChange, placeholder, type = "text", className = "" }: InputProps) {
  return (
    <input
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      type={type}
      className={"px-3 py-2 rounded-xl border border-black/20 outline-none focus:ring-2 focus:ring-black/20 " + className}
    />
  );
}
