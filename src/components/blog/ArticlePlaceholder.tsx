export default function ArticlePlaceholder({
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
      </g>
      <g fill="currentColor">
        <rect x="320" y="250" width="560" height="46" rx="10" opacity="0.26" />
        <rect x="320" y="332" width="560" height="22" rx="8" opacity="0.14" />
        <rect x="320" y="374" width="520" height="22" rx="8" opacity="0.14" />
        <rect x="320" y="416" width="470" height="22" rx="8" opacity="0.14" />
        <rect x="320" y="458" width="300" height="22" rx="8" opacity="0.14" />
      </g>
    </svg>
  );
}
