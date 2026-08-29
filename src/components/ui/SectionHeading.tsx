import React from 'react';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  description,
  align = 'center',
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col space-y-3 ${
        align === 'center' ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
    >
      {label && (
        <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
          {label}
        </span>
      )}
      <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em] text-slate-900 dark:text-white md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="font-body text-base font-normal leading-7 text-slate-600 dark:text-slate-400 max-w-2xl md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};
