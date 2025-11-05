import { LabelProps } from "../types";

export function Label({ children }: LabelProps) {
  return <div className="text-xs text-black/70 mb-1 font-medium">{children}</div>;
}
