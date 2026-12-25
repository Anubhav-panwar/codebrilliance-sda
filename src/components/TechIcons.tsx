interface TechIconProps {
  id: string;
  className?: string;
}

export function TechIcon({ id, className = 'w-6 h-6' }: TechIconProps) {
  switch (id) {
    case 'react':
    case 'reactnative':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 16V8L17.2 18.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8V12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 7.5L8.5 5L13 7.5V12.5L8.5 15L4 12.5V7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M13 12.5L16.5 10.5L20 12.5V16.5L16.5 18.5L13 16.5V12.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8.5 15V19L12.5 21L16.5 18.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6" stroke="currentColor" strokeWidth="1.6" />
          <text x="12" y="14.3" textAnchor="middle" fill="currentColor" fontSize="7.2" fontWeight="700" fontFamily="JetBrains Mono, monospace">php</text>
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 8.2L15.4 10.2V14L12 16L8.6 14V10.2L12 8.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <text x="12" y="16" textAnchor="middle" fill="currentColor" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">TS</text>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <text x="12" y="16" textAnchor="middle" fill="currentColor" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">JS</text>
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5C8.5 3.5 8.5 5 8.5 6.8V9H14.5V10.5H6.5C4.6 10.5 3.5 11.7 3.5 14C3.5 16.3 4.6 17.5 6.5 17.5H8V15C8 13.2 9.5 12 11.5 12H15C16.4 12 17.5 10.9 17.5 9.5V6.5C17.5 4.8 15.8 3.5 12 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 20.5C15.5 20.5 15.5 19 15.5 17.2V15H9.5V13.5H17.5C19.4 13.5 20.5 12.3 20.5 10C20.5 7.7 19.4 6.5 17.5 6.5H16V9C16 10.8 14.5 12 12.5 12H9C7.6 12 6.5 13.1 6.5 14.5V17.5C6.5 19.2 8.2 20.5 12 20.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'mysql':
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 6.5V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V6.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3C12 3 17.5 7.5 17.5 13C17.5 16.5 15 19.5 12 21C9 19.5 6.5 16.5 6.5 13C6.5 7.5 12 3 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 7V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6.5 15.5C9.8 18.2 14.4 18.4 18 16.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.5 15.2L19 15.7L18 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="12" y="12.5" textAnchor="middle" fill="currentColor" fontSize="6.8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">AWS</text>
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="10" width="3.2" height="2.8" stroke="currentColor" strokeWidth="1.4" />
          <rect x="8.2" y="10" width="3.2" height="2.8" stroke="currentColor" strokeWidth="1.4" />
          <rect x="12.4" y="10" width="3.2" height="2.8" stroke="currentColor" strokeWidth="1.4" />
          <rect x="8.2" y="6.4" width="3.2" height="2.8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3 13.5H19.5C19 17.5 15.8 19.5 11.2 19.5C6.5 19.5 3.4 17.2 3 13.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 17.5L8.2 4.5L12 11.5L15.8 6.5L18.5 17.5L12 21L5.5 17.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5.5 17.5L12 11.5L18.5 17.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="3" width="5" height="6" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="12" y="3" width="5" height="6" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="7" y="9" width="5" height="6" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 17.5C7 16.12 8.12 15 9.5 15H12V18C12 19.38 10.88 20.5 9.5 20.5C8.12 20.5 7 19.38 7 17.5Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}
