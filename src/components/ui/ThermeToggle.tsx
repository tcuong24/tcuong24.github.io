import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export function ThemeToggle({
  isDark,
  toggleTheme,
}: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
      aria-pressed={isDark}
      className="relative h-9 w-16 overflow-hidden rounded-full border border-slate-300 bg-slate-200 p-1 shadow-inner transition-colors duration-300 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600 dark:focus-visible:ring-offset-slate-950"
    >
      <motion.span
        className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-amber-500 shadow-md dark:bg-slate-950 dark:text-blue-300"
        animate={{ x: isDark ? 28 : 0 }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <Moon size={15} /> : <Sun size={15} />}
        </motion.span>
      </motion.span>
    </button>
  );
}
