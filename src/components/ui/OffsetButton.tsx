import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CommonProps {
  children: ReactNode;
  variant?: 'dark' | 'mint';
  className?: string;
  showArrow?: boolean;
}

type ButtonVariantProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariantProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type OffsetButtonProps = ButtonVariantProps | AnchorVariantProps;

export function OffsetButton(props: OffsetButtonProps) {
  const {
    children,
    variant = 'dark',
    className = '',
    showArrow = true,
    ...rest
  } = props;

  const baseStyles =
    variant === 'mint'
      ? 'offset-btn-mint bg-[#00E08A] text-[#0A0A0A] font-semibold border border-[#0A0A0A]'
      : 'offset-btn bg-[#0A0A0A] text-white font-medium border border-[#0A0A0A]';

  const arrowColor = variant === 'mint' ? 'text-[#0A0A0A]' : 'text-[#00E08A]';

  const classes = `group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm rounded-[2px] cursor-pointer ${baseStyles} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${arrowColor}`}
          strokeWidth={2.2}
        />
      )}
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
