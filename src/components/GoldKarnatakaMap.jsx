import { useState, useEffect, useRef } from 'react';
import './GoldKarnatakaMap.css';

/*
  GoldKarnatakaMap — renders the real Karnataka state boundary
  from GeoJSON data as a gold SVG on a dark background.
  No external map library needed.
*/

// Bounding box for Karnataka (approx from GeoJSON)
const BOUNDS = {
  minLon: 74.05, maxLon: 78.60,
  minLat: 11.59, maxLat: 18.46,
};

const SVG_W = 380;
const SVG_H = 420;
const PAD = 20;

// Simple Mercator projection into SVG coordinates
function project(lon, lat) {
  const { minLon, maxLon, minLat, maxLat } = BOUNDS;
  const geoW = maxLon - minLon;
  const geoH = maxLat - minLat;
  const scaleX = (SVG_W - 2 * PAD) / geoW;
  const scaleY = (SVG_H - 2 * PAD) / geoH;
  const scale = Math.min(scaleX, scaleY);
  const offX = PAD + ((SVG_W - 2 * PAD) - geoW * scale) / 2;
  const offY = PAD + ((SVG_H - 2 * PAD) - geoH * scale) / 2;
  const x = offX + (lon - minLon) * scale;
  const y = offY + (maxLat - lat) * scale; // flip Y
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Convert a ring of coords [[lon,lat],...] into an SVG path 'd' string
function ringToPath(ring) {
  if (!ring || ring.length < 3) return '';
  const pts = ring.map(([lon, lat]) => project(lon, lat));
  return `M${pts.map(p => p.join(',')).join(' L')} Z`;
}

// City markers with real coordinates
const CITIES = [
  { name: 'Bangalore', lon: 77.5946, lat: 12.9716, isHQ: true },
  { name: 'Mysuru',    lon: 76.6394, lat: 12.2958 },
  { name: 'Mangaluru', lon: 74.8560, lat: 12.9141 },
  { name: 'Hubli',     lon: 75.1240, lat: 15.3647 },
  { name: 'Belagavi',  lon: 74.4977, lat: 15.8497 },
  { name: 'Shivamogga',lon: 75.5681, lat: 13.9299 },
  { name: 'Hassan',    lon: 76.0996, lat: 13.0072 },
  { name: 'Tumakuru',  lon: 77.1010, lat: 13.3379 },
];

export default function GoldKarnatakaMap() {
  const [paths, setPaths] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const svgRef = useRef(null);

  useEffect(() => {
    fetch('/karnataka.geojson')
      .then(r => r.json())
      .then(data => {
        const allPaths = [];
        data.features.forEach((feature, fi) => {
          const { type, coordinates } = feature.geometry;
          if (type === 'Polygon') {
            // Only outer ring (index 0) for clean outline
            allPaths.push({ d: ringToPath(coordinates[0]), idx: fi });
          } else if (type === 'MultiPolygon') {
            coordinates.forEach((poly, pi) => {
              allPaths.push({ d: ringToPath(poly[0]), idx: fi * 100 + pi });
            });
          }
        });
        setPaths(allPaths);
        setLoaded(true);
      })
      .catch(err => console.error('Failed to load Karnataka GeoJSON:', err));
  }, []);

  // Project city positions
  const cityPins = CITIES.map(c => {
    const [x, y] = project(c.lon, c.lat);
    return { ...c, x, y };
  });

  return (
    <div className={`kt-map ${loaded ? 'kt-map--loaded' : ''}`}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="kt-map__svg"
        role="img"
        aria-label="Gold themed map of Karnataka state"
      >
        <defs>
          {/* Gold gradient fill */}
          <linearGradient id="ktGoldFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(212,175,55,0.08)" />
            <stop offset="50%" stopColor="rgba(212,175,55,0.04)" />
            <stop offset="100%" stopColor="rgba(212,175,55,0.08)" />
          </linearGradient>

          {/* Gold stroke gradient */}
          <linearGradient id="ktGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A07820" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#A07820" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="ktGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* HQ pulse animation */}
          <radialGradient id="hqGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient background glow */}
        <ellipse
          cx={SVG_W / 2} cy={SVG_H / 2}
          rx={SVG_W * 0.45} ry={SVG_H * 0.45}
          fill="radial-gradient(rgba(212,175,55,0.05), transparent)"
          opacity="0.3"
        />

        {/* District outlines — the real Karnataka shape */}
        <g className="kt-map__districts">
          {paths.map(({ d, idx }) => (
            <path
              key={idx}
              d={d}
              fill="url(#ktGoldFill)"
              stroke="url(#ktGoldStroke)"
              strokeWidth="0.6"
              strokeLinejoin="round"
              className="kt-map__district"
            />
          ))}
        </g>

        {/* Outer glow layer */}
        <g className="kt-map__glow" filter="url(#ktGlow)">
          {paths.map(({ d, idx }) => (
            <path
              key={`g-${idx}`}
              d={d}
              fill="none"
              stroke="rgba(212,175,55,0.15)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* State name */}
        <text
          x={SVG_W / 2} y={SVG_H / 2 - 20}
          textAnchor="middle"
          fill="rgba(212,175,55,0.12)"
          fontSize="22"
          fontFamily="Cormorant Garamond, serif"
          fontStyle="italic"
          fontWeight="700"
        >
          Karnataka
        </text>

        {/* Coverage rings from Bangalore */}
        {loaded && cityPins.filter(c => c.isHQ).map(hq => (
          <g key="rings">
            {[1, 2, 3].map(r => (
              <circle
                key={r}
                cx={hq.x} cy={hq.y}
                r={r * 30}
                fill="none"
                stroke="rgba(212,175,55,0.06)"
                strokeWidth="0.6"
                strokeDasharray="3 5"
                className="kt-map__ring"
                style={{
                  animation: `mapPulse ${2 + r * 0.5}s ease-out infinite`,
                  animationDelay: `${r * 0.4}s`,
                  transformOrigin: `${hq.x}px ${hq.y}px`,
                }}
              />
            ))}
          </g>
        ))}

        {/* City pins */}
        {loaded && cityPins.map((pin, i) => (
          <g key={pin.name} className="kt-map__pin" style={{ animationDelay: `${i * 0.1}s` }}>
            {pin.isHQ ? (
              <>
                {/* HQ — larger glowing dot */}
                <circle cx={pin.x} cy={pin.y} r="10" fill="url(#hqGlow)" className="kt-map__hq-pulse" />
                <circle cx={pin.x} cy={pin.y} r="5" fill="#D4AF37" />
                <circle cx={pin.x} cy={pin.y} r="2" fill="#0a0a0a" />
                {/* Label */}
                <rect x={pin.x + 8} y={pin.y - 10} width="80" height="20" rx="3"
                  fill="rgba(5,5,5,0.85)" stroke="rgba(212,175,55,0.3)" strokeWidth="0.5" />
                <text x={pin.x + 14} y={pin.y + 4} fill="#D4AF37" fontSize="9"
                  fontFamily="DM Sans, sans-serif" fontWeight="600">
                  Bangalore ✦
                </text>
              </>
            ) : (
              <>
                {/* Small city dot */}
                <circle cx={pin.x} cy={pin.y} r="3" fill="rgba(212,175,55,0.35)" className="kt-map__city-dot" />
                <circle cx={pin.x} cy={pin.y} r="1.3" fill="#D4AF37" />
                <text x={pin.x + 5} y={pin.y + 3} fill="rgba(212,175,55,0.4)" fontSize="7"
                  fontFamily="DM Sans, sans-serif" fontWeight="500">
                  {pin.name}
                </text>
              </>
            )}
          </g>
        ))}

        {/* Corner crosshairs */}
        {[[15, 15], [SVG_W - 15, 15], [15, SVG_H - 15], [SVG_W - 15, SVG_H - 15]].map(([x, y], i) => (
          <g key={i} opacity="0.2">
            <line x1={x - 8} y1={y} x2={x + 8} y2={y} stroke="#D4AF37" strokeWidth="0.4" />
            <line x1={x} y1={y - 8} x2={x} y2={y + 8} stroke="#D4AF37" strokeWidth="0.4" />
          </g>
        ))}
      </svg>
    </div>
  );
}
