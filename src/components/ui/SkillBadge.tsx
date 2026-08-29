import React from 'react';
import { motion } from 'motion/react';

interface SkillBadgeProps {
  name: string;
  icon?: React.ReactNode;
  delay?: number;
  level?: 'core' | 'experienced' | 'familiar';
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({
  name,
  icon,
  delay = 0,
  level = 'familiar',
}) => {
  const isCore = level === 'core';

  return (
    <motion.span
      initial={{ opacity: 0, y: 12, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{
        duration: 0.35,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
        scale: 1.05,
        transition: { duration: 0.18 },
      }}
      whileTap={{ scale: 0.97 }}
      className={
        isCore
          ? `inline-flex cursor-default items-center gap-2 rounded-full
             border border-blue-300 bg-blue-50 px-3.5 py-1.5
             text-sm font-semibold text-blue-700 shadow-sm
             hover:shadow-md hover:shadow-blue-500/20
             dark:border-blue-500/40 dark:bg-blue-500/10
             dark:text-blue-300`
          : `inline-flex cursor-default items-center gap-2 rounded-full
             border border-slate-200 bg-slate-50 px-3.5 py-1.5
             text-sm font-medium text-slate-700 shadow-sm
             hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700
             dark:border-slate-700 dark:bg-slate-800
             dark:text-slate-300 dark:hover:border-blue-500/60
             dark:hover:bg-blue-500/10 dark:hover:text-blue-300`
      }
    >
      {isCore && (
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
      )}

      {icon}
      <span>{name}</span>
    </motion.span>
  );
};