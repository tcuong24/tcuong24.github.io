import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  asAnchor?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  download?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  asAnchor = false,
  href,
  target,
  rel,
  download,
  ...props
}) => {
  const baseClass =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl font-body text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer';

  const variantClass =
    variant === 'primary'
      ? 'bg-blue-600 px-5 text-white hover:bg-blue-700 hover:shadow-md focus-visible:ring-offset-2 dark:bg-blue-600 dark:hover:bg-blue-500'
      : 'border border-slate-300 bg-white px-5 text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white';

  const combinedClass = `${baseClass} ${variantClass} ${className}`;

  if (asAnchor && href) {
    return (
      <a href={href} target={target} rel={rel} download={download} className={combinedClass}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
};
