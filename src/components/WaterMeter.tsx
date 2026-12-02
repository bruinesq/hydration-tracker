import { motion } from "framer-motion";

interface WaterMeterProps {
  percent: number; // 0-100+ (can exceed 100)
}

/**
 * Thin vertical progress meter. It stretches to the height of its parent
 * row, so it can sit beside the logging form instead of taking a row of
 * its own.
 */
export default function WaterMeter({ percent }: WaterMeterProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div className="flex flex-col items-center gap-1 self-stretch">
      <div
        className="relative w-7 flex-1 overflow-hidden rounded-full border-2 border-sky-200 bg-sky-50 shadow-inner dark:border-sky-900 dark:bg-slate-800"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        aria-label="Progress toward today's goal"
      >
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-500 to-sky-300"
          initial={{ height: 0 }}
          animate={{ height: `${clamped}%` }}
          transition={{ type: "spring", stiffness: 60, damping: 14 }}
        />
        {[25, 50, 75].map((tick) => (
          <span
            key={tick}
            className="absolute left-1/2 h-px w-3 -translate-x-1/2 bg-sky-400/50"
            style={{ bottom: `${tick}%` }}
          />
        ))}
      </div>
      <span className="text-xs font-bold text-sky-700 dark:text-sky-300">{Math.round(percent)}%</span>
    </div>
  );
}
