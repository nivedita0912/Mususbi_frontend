'use client';

import type React from 'react';
import { cn } from '@/lib/utils';
import { JSX } from 'react';

type HeadingProps = {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
  color: 'light' | 'dark';
};

export function Heading({ level, children, className, color }: HeadingProps) {
  const Component = `h${level}` as keyof JSX.IntrinsicElements;

  const sizes = {
    1: 'text-4xl sm:text-5xl font-bold md:leading-tight',
    2: 'text-3xl sm:text-4xl font-bold leading-snug',
    3: 'text-2xl sm:text-3xl font-bold leading-normal',
    4: 'text-xl sm:text-2xl font-semibold leading-relaxed',
    5: 'text-lg sm:text-xl font-semibold leading-loose',
    6: 'text-base sm:text-lg font-semibold leading-loose',
  };

  const colorStyles = {
    light: 'text-gray-200 dark:text-gray-100',
    dark: 'text-gray-800 dark:text-gray-100',
  };

  return (
    <Component className={cn(sizes[level], colorStyles[color], className)}>
      {children}
    </Component>
  );
}

type ParagraphProps = {
  children: React.ReactNode;
  className?: string;
  size: 'normal' | 'small' | 'smaller';
  color: 'light' | 'dark';
};

export function Paragraph({
  children,
  className,
  size,
  color,
}: ParagraphProps) {
  const sizeStyles = {
    normal:
      'text-[16px] md:text-[17px] lg:text-[18px] leading-para-line-height',
    small:
      'text-[14px] md:text-[15px] lg:text-[16px] leading-para-small-line-height',
    smaller:
      'text-[10px] md:text-[12px] lg:text-[12px] leading-para-small-line-height',
  };

  const colorStyles = {
    light: 'text-gray-200',
    dark: 'text-[#4a4a4a]',
  };

  return (
    <p className={cn(sizeStyles[size], colorStyles[color], className)}>
      {children}
    </p>
  );
}
