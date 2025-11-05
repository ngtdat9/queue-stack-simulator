import { motion } from "framer-motion";
import { QueueViewProps } from "../types";

export function QueueView({ cells, head, tail, length }: QueueViewProps) {
  return (
    <div className="flex flex-col gap-3">
      <div 
        className="grid" 
        style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(48px, 1fr))`, gap: 8 }}
      >
        {cells.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className={
              "relative rounded-xl border shadow-sm px-2 py-3 text-center " +
              (c.value !== null 
                ? "bg-white border-black/20" 
                : "bg-gradient-to-b from-gray-50 to-white border-black/10")
            }
          >
            <div className="text-[10px] text-black/60 mb-1">[{i}]</div>
            <div className="font-mono text-sm">{c.value === null ? "" : c.value}</div>
            {i === head && (
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow">
                head
              </span>
            )}
            {i === tail && (
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded-full shadow">
                tail
              </span>
            )}
          </motion.div>
        ))}
      </div>
      <div className="text-xs text-black/60">
        length: <b>{length}</b>
      </div>
    </div>
  );
}
