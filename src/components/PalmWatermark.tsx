interface PalmWatermarkProps {
  className?: string;
  flip?: boolean;
}

export default function PalmWatermark({
  className = "",
  flip = false,
}: PalmWatermarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      fill="none"
      className={`pointer-events-none select-none text-ink/[0.045] ${
        flip ? "-scale-x-100" : ""
      } ${className}`}
    >
      <path
        d="M28 296C68 228 134 148 256 64"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M84 226C52 190 42 146 48 104C78 136 94 176 94 214"
        fill="currentColor"
      />
      <path
        d="M114 192C78 154 66 106 76 62C108 98 124 140 124 180"
        fill="currentColor"
      />
      <path
        d="M148 158C116 118 110 72 126 30C152 68 164 110 158 148"
        fill="currentColor"
      />
      <path
        d="M186 124C162 88 164 48 186 14C204 50 208 86 196 116"
        fill="currentColor"
      />
      <path
        d="M104 206C146 218 192 214 236 194C198 176 154 176 116 194"
        fill="currentColor"
      />
      <path
        d="M138 172C182 182 228 174 272 148C232 134 188 138 150 158"
        fill="currentColor"
      />
      <path
        d="M174 138C218 144 260 132 300 100C260 92 218 100 184 124"
        fill="currentColor"
      />
      <path
        d="M210 102C248 104 282 90 312 60C278 56 242 66 218 90"
        fill="currentColor"
      />
    </svg>
  );
}
