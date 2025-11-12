import { cn } from '@/lib/utils';

const HullLogo = ({
  className,
  textClassName,
}: {
  className?: string;
  textClassName?: string;
}) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M16 3.5L4 10.5V21.5L16 28.5L28 21.5V10.5L16 3.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 10.5L16 17.5L28 10.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 28.5V17.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          'text-2xl font-bold tracking-tighter bg-gradient-to-r from-primary via-emerald-500 to-accent bg-clip-text text-transparent',
          textClassName
        )}
      >
        HULL IA
      </span>
    </div>
  );
};

export default HullLogo;
