interface TornPaperEdgeProps {
  position: "top" | "bottom";
  fill?: string;
  className?: string;
}

export default function TornPaperEdge({
  position,
  fill = "#FFFBF5",
  className = "",
}: TornPaperEdgeProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-20 overflow-hidden leading-none ${
        position === "top" ? "-top-[1px]" : "-bottom-[1px]"
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className={`block w-full h-7 sm:h-10 md:h-12 ${
          position === "top" ? "rotate-180" : ""
        }`}
      >
        <path
          fill={fill}
          d="M0,54 L0,26 L28,31 L56,19 L89,29 L126,15 L164,27 L203,14 L245,25 L286,18 L328,30 L372,13 L418,24 L462,16 L508,29 L553,12 L598,26 L645,17 L692,28 L739,14 L786,27 L834,15 L882,29 L929,18 L977,26 L1026,13 L1075,28 L1124,16 L1172,27 L1221,14 L1270,29 L1318,17 L1368,28 L1412,19 L1440,26 L1440,54 Z"
        />
      </svg>
    </div>
  );
}
