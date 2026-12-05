import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function BrandMark({ className = "w-8 h-8", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect width="36" height="36" rx="9" fill="#172B45" />
      <path
        d="M11 10.5C11 9.67157 11.6716 9 12.5 9H20.5L25 13.5V25.5C25 26.3284 24.3284 27 23.5 27H12.5C11.6716 27 11 26.3284 11 25.5V10.5Z"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20 9V14H25"
        stroke="#C9A45C"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 19.5L17 22L22 16.5"
        stroke="#13877D"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OverviewIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="11" y="3" width="6" height="6" rx="1.5" />
      <rect x="3" y="11" width="6" height="6" rx="1.5" />
      <rect x="11" y="11" width="6" height="6" rx="1.5" />
    </svg>
  );
}

export function ChatIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4 5.5C4 4.67157 4.67157 4 5.5 4H14.5C15.3284 4 16 4.67157 16 5.5V12.5C16 13.3284 15.3284 14 14.5 14H8L4.5 16.75V14H5.5C4.67157 14 4 13.3284 4 12.5V5.5Z" />
      <path d="M7.5 8.5H12.5" />
      <path d="M7.5 11H10.5" />
    </svg>
  );
}

export function ClauseIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M5 3.5H12.5L15.5 6.5V16.5H5V3.5Z" />
      <path d="M12 3.5V7H15.5" />
      <path d="M7.5 10H12.5" />
      <path d="M7.5 13H11" />
    </svg>
  );
}

export function NegotiationIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M10 3V16" />
      <path d="M4.5 6.5H15.5" />
      <path d="M4.5 6.5L2.75 10.75C3.5 11.75 5.5 11.75 6.25 10.75L4.5 6.5Z" />
      <path d="M15.5 6.5L13.75 10.75C14.5 11.75 16.5 11.75 17.25 10.75L15.5 6.5Z" />
      <path d="M7 16H13" />
    </svg>
  );
}

export function UploadCloudIcon({ className = "w-6 h-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 16V7" />
      <path d="M8.5 10.5L12 7L15.5 10.5" />
      <path d="M20 16.5C21.2 15.8 22 14.5 22 13C22 10.8 20.2 9 18 9C17.8 9 17.5 9 17.3 9.1C16.4 6.7 14.1 5 11.5 5C8.1 5 5.3 7.7 5.3 11.1C5.3 11.4 5.3 11.7 5.4 12C3.5 12.4 2 14.1 2 16.1C2 18.4 3.9 20.2 6.2 20.2H17.5" />
    </svg>
  );
}

export function FilePdfIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3.5H14.5L19 8V20.5H6V3.5Z" />
      <path d="M14 3.5V8.5H19" />
      <path d="M9.5 13H15.5" />
      <path d="M9.5 16.5H13.5" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M10 2.5L16 5V9.5C16 13.5 13.4 16.5 10 17.75C6.6 16.5 4 13.5 4 9.5V5L10 2.5Z" />
      <path d="M7.5 10L9.25 11.75L12.75 8" />
    </svg>
  );
}

export function CheckCircleIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M7 10.25L9 12.25L13.25 8" />
    </svg>
  );
}

export function SpinnerIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`animate-spin ${className}`}
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2.5"
      />
      <path
        d="M21 12A9 9 0 0 0 12 3"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AlertTriangleIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M10 3.25L17.25 16H2.75L10 3.25Z" />
      <path d="M10 8V11.25" />
      <circle cx="10" cy="13.75" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HelpCircleIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M7.75 7.75C8.1 6.8 9 6.25 10 6.25C11.25 6.25 12.25 7.1 12.25 8.2C12.25 9.25 11.4 9.75 10.65 10.2C10.15 10.5 10 10.85 10 11.5" />
      <circle cx="10" cy="13.75" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10H15.5" />
      <path d="M11 5.5L15.5 10L11 14.5" />
    </svg>
  );
}

export function SendIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M17 3L9.25 10.75" />
      <path d="M17 3L12.25 17L9.25 10.75L3 7.75L17 3Z" />
    </svg>
  );
}

export function CopyIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="7" y="7" width="9.5" height="9.5" rx="1.75" />
      <path d="M13 7V5.25C13 4.2835 12.2165 3.5 11.25 3.5H5.25C4.2835 3.5 3.5 4.2835 3.5 5.25V11.25C3.5 12.2165 4.2835 13 5.25 13H7" />
    </svg>
  );
}

export function CheckIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10.5L8.25 14.25L15.75 6.25" />
    </svg>
  );
}
