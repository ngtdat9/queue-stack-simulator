import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { StackViewProps } from "../types";

export function StackView({ cells, topIndex }: StackViewProps) {
  return (
    <div className="grid grid-cols-1 gap-2" style={{ gridAutoRows: "minmax(44px, auto)" }}>
      {cells.map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className={
            "relative rounded-xl border shadow-sm px-3 py-2 flex items-center justify-between " +
            (c.value !== null 
              ? "bg-white border-black/20" 
              : "bg-gradient-to-r from-gray-50 to-white border-black/10")
          }
        >
          <span className="text-xs text-black/60">[{i}]</span>
          <span className="font-mono text-sm">{c.value === null ? "" : c.value}</span>
          {i === topIndex && c.value !== null && (
            <span className="absolute -top-2 -right-2 text-[10px] bg-black text-white px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
              <ChevronUp className="w-3 h-3" />
              top
            </span>
          )}
        </motion.div>
      )).reverse()}
    </div>
  );
}
