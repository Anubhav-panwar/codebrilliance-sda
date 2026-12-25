interface LogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ inverted = false, size = 'md' }: LogoProps) {
  const iconSize = size === 'lg' ? 32 : size === 'sm' ? 22 : 26;
  const textClass =
    size === 'lg'
      ? 'text-[21px] tracking-[-0.03em]'
      : size === 'sm'
      ? 'text-[15px] tracking-[-0.025em]'
      : 'text-[17.5px] tracking-[-0.03em]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <rect
          width="32"
          height="32"
          rx="7"
          fill={inverted ? '#F7F5F0' : '#111113'}
        />
        <path
          d="M12 10.5L7 16L12 21.5"
          stroke={inverted ? '#111113' : '#F7F5F0'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 10.5L25 16L20 21.5"
          stroke="#264BFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 8.5L14.5 23.5"
          stroke="#264BFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-semibold ${textClass} ${
          inverted ? 'text-[#F7F5F0]' : 'text-[#111113]'
        }`}
      >
        CodeBrilliance
      </span>
    </span>
  );
}
