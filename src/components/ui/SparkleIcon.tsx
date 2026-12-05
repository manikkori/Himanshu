interface SparkleIconProps {
  className?: string;
}

/**
 * 4-point crisp geometric star icon used in the tilted marquee banner and service cards.
 */
export function SparkleIcon({ className = 'w-5 h-5' }: SparkleIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
    </svg>
  );
}
