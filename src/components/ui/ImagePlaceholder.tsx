export default function ImagePlaceholder({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 675"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor">
        <rect
          x="24"
          y="24"
          width="1152"
          height="627"
          strokeWidth="2"
          opacity="0.18"
        />
        <line
          x1="320"
          y1="470"
          x2="920"
          y2="470"
          strokeWidth="3"
          opacity="0.22"
        />
      </g>
      <g fill="currentColor">
        <rect x="380" y="380" width="120" height="90" rx="8" opacity="0.14" />
        <rect x="540" y="300" width="120" height="170" rx="8" opacity="0.18" />
        <rect x="700" y="220" width="120" height="250" rx="8" opacity="0.24" />
        <circle cx="440" cy="340" r="9" opacity="0.40" />
        <circle cx="600" cy="260" r="9" opacity="0.40" />
        <circle cx="760" cy="180" r="9" opacity="0.40" />
      </g>
    </svg>
  );
}
