export function LogoIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 46 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="paint0_linear"
          x1="14"
          y1="30"
          x2="32"
          y2="16"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      <rect
        x="5"
        y="5"
        width="36"
        height="36"
        rx="10"
        fill="#111827"
        stroke="#2B3648"
        strokeWidth="1.5"
      />

      <path
        d="M14 30L20 22L24 26L32 16"
        stroke="url(#paint0_linear)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}