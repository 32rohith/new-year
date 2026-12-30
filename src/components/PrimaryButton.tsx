import { ArrowRight } from 'lucide-react';
import React from 'react';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  showArrow?: boolean;
  icon?: React.ReactNode;
  type?: 'button' | 'submit';
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  onClick,
  className = '',
  showArrow = true,
  icon,
  type = 'button',
}) => {
  return (
    <button
      type={type}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      className={`cta-pill group inline-flex items-center justify-center gap-3 rounded-full py-2.5 pl-6 pr-2.5 text-[14px] font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/90 ${className}`}
    >
      <span className="whitespace-nowrap">{children}</span>
      {showArrow && (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#24124d]/90 text-[#ffe2a4] transition-transform duration-200 group-hover:translate-x-0.5">
          {icon ?? <ArrowRight className="h-4 w-4" strokeWidth={2.4} />}
        </span>
      )}
    </button>
  );
};
