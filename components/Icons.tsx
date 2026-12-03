import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function WifiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M2 7.5a12 12 0 0 1 16 0M5 11a8 8 0 0 1 10 0M8 14.3a3.5 3.5 0 0 1 4 0" />
      <circle cx="10" cy="17" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HeadphonesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M4 12V9a6 6 0 0 1 12 0v3" />
      <rect x="2.5" y="11" width="3.5" height="6" rx="1.5" />
      <rect x="14" y="11" width="3.5" height="6" rx="1.5" />
    </svg>
  );
}

export function BluetoothIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="m6 6 8 8-4 3V3l4 3-8 8" />
    </svg>
  );
}

export function BatteryIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <rect x="0.6" y="1" width="21" height="12" rx="2.5" />
      <rect x="2.4" y="2.8" width="15" height="8.4" rx="1.2" fill="currentColor" stroke="none" />
      <path d="M23.5 5v4" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <path d="M2 6h9m4 0h3M2 14h3m4 0h9" />
      <circle cx="13" cy="6" r="2" fill="#fff" />
      <circle cx="7" cy="14" r="2" fill="#fff" />
    </svg>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" {...props}>
      <path d="M13.5 2.2c.1 1-.3 1.9-.9 2.6-.7.8-1.7 1.3-2.6 1.2-.1-1 .3-2 .9-2.7.7-.8 1.8-1.3 2.6-1.1ZM16.7 13.7c-.5 1.1-.7 1.6-1.3 2.6-.8 1.4-2 3.1-3.5 3.1-1.3 0-1.6-.8-3.4-.8s-2.1.8-3.4.8c-1.5 0-2.7-1.6-3.5-3C.3 13.6-.1 9.7 1.5 7.4c1-1.5 2.6-2.3 4.1-2.3 1.5 0 2.5.8 3.4.8.8 0 2.1-1 3.6-.8.6 0 2.4.2 3.5 1.9-.1.1-2.1 1.2-2.1 3.6 0 2.8 2.4 3.8 2.7 3.1Z" />
    </svg>
  );
}

export function WindowsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" {...props}>
      <path fill="#f25022" d="M1 2.8 8.8 1.7v7.2H1z" />
      <path fill="#7fba00" d="M10.2 1.5 19 0v8.9h-8.8z" />
      <path fill="#00a4ef" d="M1 11h7.8v7.2L1 17.1z" />
      <path fill="#ffb900" d="M10.2 11H19v8.9l-8.8-1.2z" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M4 2.8a.8.8 0 0 1 1.2-.7l8 5.2a.8.8 0 0 1 0 1.4l-8 5.2A.8.8 0 0 1 4 13.2z" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.1" {...props}>
      <path d="m2.5 8.3 3.4 3.3 7.6-7.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M8 2.5v11M2.5 8h11" strokeLinecap="round" />
    </svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M2.5 8h11" strokeLinecap="round" />
    </svg>
  );
}

export function FolderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 38" {...props}>
      <path d="M2 7a4 4 0 0 1 4-4h12l5 5h19a4 4 0 0 1 4 4v21a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#5eb0f7" />
      <path d="M2 12h44v5H2z" fill="#7cc0fa" />
      <path d="M2 17h44v17a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="#3d9bea" />
    </svg>
  );
}

export function CardIcon({ color = "#1f4fd8", ...props }: IconProps & { color?: string }) {
  return (
    <svg viewBox="0 0 72 50" {...props}>
      <rect x="2" y="2" width="68" height="46" rx="2" fill="#fff" stroke="#cfcfcf" />
      <rect x="2" y="2" width="68" height="9" fill={color} />
      <rect x="26" y="13" width="20" height="4" fill={color} opacity=".7" />
      <text x="36" y="33" textAnchor="middle" fontSize="9" fontFamily="sans-serif" fontWeight="700" fill="#111">
        zokoza
      </text>
      <rect x="2" y="43" width="68" height="5" fill={color} />
    </svg>
  );
}

export function WheelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" {...props}>
      <defs>
        <linearGradient id="wheel-g" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ff3b6b" />
          <stop offset=".33" stopColor="#ffc72c" />
          <stop offset=".66" stopColor="#3ddc84" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill="url(#wheel-g)" />
      <circle cx="20" cy="20" r="7.5" fill="#fff" />
      <circle cx="20" cy="20" r="3.8" fill="#9ecbff" />
      <circle cx="20" cy="4" r="2.4" fill="#fff" opacity=".7" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 62" {...props}>
      <rect x="5" y="1" width="30" height="60" rx="5" fill="#2a3440" stroke="#111" />
      <rect x="8" y="11" width="24" height="20" rx="1" fill="#90a9b8" />
      <rect x="9" y="12" width="22" height="7" fill="#4b8fb5" />
      <circle cx="20" cy="8" r="1.5" fill="#0c1117" />
      {Array.from({ length: 3 }).flatMap((_, row) =>
        Array.from({ length: 3 }).map((__, col) => (
          <rect key={`${row}-${col}`} x={9 + col * 8} y={35 + row * 7} width="6" height="5" rx="1" fill="#d7dde0" />
        )),
      )}
    </svg>
  );
}

export function PhotoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 52 42" {...props}>
      <rect x="1" y="1" width="50" height="40" rx="2" fill="#fff" stroke="#ccc" />
      <rect x="4" y="4" width="44" height="30" fill="#1870a8" />
      <circle cx="36" cy="12" r="4" fill="#ffe680" />
      <path d="M4 31 18 18l9 8 8-6 13 12v2H4z" fill="#ffd85e" />
      <path d="m4 34 16-9 12 9z" fill="#1d8f5b" />
    </svg>
  );
}

export function CatIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 44 44" {...props}>
      <path d="M6 15 9 3l9 8h8l9-8 3 12v15a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8z" fill="#e7d3b8" stroke="#7a6551" strokeWidth="1.5" />
      <circle cx="16" cy="24" r="2.4" fill="#222" />
      <circle cx="28" cy="24" r="2.4" fill="#222" />
      <path d="m20 30 2 2 2-2" fill="none" stroke="#7a6551" strokeWidth="1.5" />
      <path d="M13 32h-6M13 35h-5M31 32h6M31 35h5" stroke="#7a6551" strokeWidth="1" />
    </svg>
  );
}

export function RetroComputerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 44 44" {...props}>
      <rect x="3" y="2" width="38" height="28" rx="2" fill="#d9d9d9" stroke="#777" />
      <rect x="7" y="6" width="30" height="19" fill="#1b3a8f" />
      <text x="22" y="18" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#b9f4ff">
        hi!
      </text>
      <rect x="10" y="30" width="24" height="8" rx="1" fill="#c8c8c8" stroke="#888" />
      <rect x="19" y="32" width="6" height="2" fill="#888" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <path d="M5.5 14.5 14.5 5.5M7 5.5h7.5V13" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v6a2.5 2.5 0 0 1-2.5 2.5H9l-4 3v-3H5.5A2.5 2.5 0 0 1 3 11.5z" strokeLinejoin="round" />
      <path d="M10 6.5v5M7.5 9h5" strokeLinecap="round" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 1.5 14 9l7.5 3-7.5 3-2 7.5L10 15l-7.5-3L10 9z" />
    </svg>
  );
}

export function BeachballIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" {...props}>
      <defs>
        <clipPath id="ball-clip"><circle cx="20" cy="20" r="18" /></clipPath>
      </defs>
      <g clipPath="url(#ball-clip)">
        <path d="M0 0h20v40H0z" fill="#ff4d6d" />
        <path d="M20 0h20v20H20z" fill="#ffd23f" />
        <path d="M20 20h20v20H20z" fill="#4ecdc4" />
        <path d="M0 20h20v20H0z" fill="#fff" />
      </g>
      <circle cx="20" cy="20" r="18" fill="none" stroke="#00000030" />
      <circle cx="20" cy="20" r="4" fill="#fff" />
    </svg>
  );
}

export function FlowerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse key={deg} cx="24" cy="12" rx="7" ry="11" fill="#f6a6c1" stroke="#d97d9e" strokeWidth="1" transform={`rotate(${deg} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="6" fill="#ffd23f" stroke="#d9a521" />
    </svg>
  );
}

export function SpeakerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M11 5 6 9H3v6h3l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

export function VideoThumbIcon({ tone = "#1f2937", ...props }: IconProps & { tone?: string }) {
  return (
    <svg viewBox="0 0 120 80" {...props}>
      <rect width="120" height="80" rx="6" fill={tone} />
      <rect x="6" y="6" width="108" height="68" rx="3" fill="#ffffff14" />
      <circle cx="60" cy="40" r="13" fill="#ffffffcc" />
      <path d="m56 33 12 7-12 7z" fill={tone} />
    </svg>
  );
}

export function GifSquareIcon({ tone = "#ffd23f", ...props }: IconProps & { tone?: string }) {
  return (
    <svg viewBox="0 0 80 80" {...props}>
      <rect width="80" height="80" rx="6" fill={tone} />
      <circle cx="40" cy="36" r="15" fill="#ffffff88" />
      <path d="M8 68c12-18 24-26 32-26s20 8 32 26z" fill="#00000033" />
    </svg>
  );
}
