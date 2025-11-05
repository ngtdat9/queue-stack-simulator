import { ButtonProps } from "../types";

export function Button({ children, onClick, variant = "solid", disabled }: ButtonProps) {
  const base = "px-3 py-2 rounded-2xl text-sm transition shadow-sm disabled:opacity-40 disabled:cursor-not-allowed";
  const solid = "bg-black text-white hover:bg-black/90";
  const outline = "border border-black/20 hover:bg-black/5";
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={[base, variant === "solid" ? solid : outline].join(" ")}
    >
      {children}
    </button>
  );
}
