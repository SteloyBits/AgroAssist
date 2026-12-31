import indiaMap from "@svg-maps/india";

const EXCLUDED_ISLANDS = new Set(["an", "ld"]);

export default function IndiaMapVisual() {
  const viewBox = indiaMap.viewBox || "0 0 612 696";
  const mainlandLocations = indiaMap.locations.filter(
    (loc) => !EXCLUDED_ISLANDS.has(loc.id)
  );

  return (
    <div className="agro-map-frame">
      <svg
        className="agro-map-svg"
        viewBox={viewBox}
        role="img"
        aria-label="Sunlit terraced farmland framed within the silhouette of India"
      >
        <defs>
          <mask
            id="agro-india-silhouette"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="612"
            height="696"
          >
            <rect x="0" y="0" width="612" height="696" fill="#000000" />
            {mainlandLocations.map((loc) => (
              <path
                key={loc.id}
                d={loc.path}
                fill="#ffffff"
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            ))}
          </mask>
          <linearGradient id="agro-sun-tint" x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#fff8d6" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#1b5e20" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        <g mask="url(#agro-india-silhouette)">
          <image
            href="/images/bg-image-1.jpg"
            x="0"
            y="0"
            width="612"
            height="696"
            preserveAspectRatio="xMidYMid slice"
          />
          {/* Subtle atmospheric highlight echoing the golden sunrise wash in the reference */}
          <rect
            x="0"
            y="0"
            width="612"
            height="696"
            fill="url(#agro-sun-tint)"
            style={{ mixBlendMode: "soft-light" }}
          />
        </g>
      </svg>
    </div>
  );
}
