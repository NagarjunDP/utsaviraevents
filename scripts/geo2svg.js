// Convert Karnataka GeoJSON to simplified SVG path
// Reads the district polygons, finds min/max bounds, and creates the state outline

const fs = require('fs');
const data = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));

let allCoords = [];
data.features.forEach(f => {
  const coords = f.geometry.coordinates;
  if (f.geometry.type === 'Polygon') {
    coords.forEach(ring => allCoords.push(ring));
  } else if (f.geometry.type === 'MultiPolygon') {
    coords.forEach(poly => poly.forEach(ring => allCoords.push(ring)));
  }
});

// Find bounding box
let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
allCoords.forEach(ring => ring.forEach(([lon, lat]) => {
  if (lon < minLon) minLon = lon;
  if (lon > maxLon) maxLon = lon;
  if (lat < minLat) minLat = lat;
  if (lat > maxLat) maxLat = lat;
}));

const svgW = 380, svgH = 300, pad = 15;
const geoW = maxLon - minLon, geoH = maxLat - minLat;
const scale = Math.min((svgW - 2*pad) / geoW, (svgH - 2*pad) / geoH);

function project(lon, lat) {
  const x = pad + (lon - minLon) * scale;
  const y = pad + (maxLat - lat) * scale; // flip Y
  return [Math.round(x*10)/10, Math.round(y*10)/10];
}

// Output all district paths (outer rings only = index 0 of each polygon)
let paths = [];
data.features.forEach(f => {
  const coords = f.geometry.coordinates;
  let rings;
  if (f.geometry.type === 'Polygon') {
    rings = [coords[0]]; // outer ring
  } else {
    rings = coords.map(poly => poly[0]);
  }
  
  rings.forEach(ring => {
    // Simplify: take every Nth point
    const simplified = [];
    const step = Math.max(1, Math.floor(ring.length / 40));
    for (let i = 0; i < ring.length; i += step) {
      simplified.push(ring[i]);
    }
    // Always include last point
    if (simplified[simplified.length-1] !== ring[ring.length-1]) {
      simplified.push(ring[ring.length-1]);
    }
    
    const pts = simplified.map(([lon, lat]) => project(lon, lat));
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      d += ` L${pts[i][0]},${pts[i][1]}`;
    }
    d += ' Z';
    paths.push(d);
  });
});

// Find the outermost boundary by finding the largest polygon
// For a state outline, we'd ideally dissolve all districts,
// but for visual purposes, just output all district outlines
console.log('Bounding box:', { minLon, maxLon, minLat, maxLat });
console.log('Scale:', scale);
console.log('\n// All district paths combined:');
console.log(`const ktPaths = [\n${paths.map(p => `  "${p}"`).join(',\n')}\n];`);

// Also: approximate outer boundary by finding extreme points per angle
const cx = (minLon + maxLon) / 2, cy = (minLat + maxLat) / 2;
let outline = [];
const ANGLES = 120;
for (let a = 0; a < ANGLES; a++) {
  const angle = (a / ANGLES) * 2 * Math.PI;
  let maxDist = 0, bestPt = null;
  allCoords.forEach(ring => ring.forEach(([lon, lat]) => {
    const dx = lon - cx, dy = lat - cy;
    const ptAngle = Math.atan2(dy, dx);
    const angleDiff = Math.abs(((ptAngle - angle + Math.PI) % (2*Math.PI)) - Math.PI);
    if (angleDiff < Math.PI / ANGLES) {
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist > maxDist) { maxDist = dist; bestPt = [lon, lat]; }
    }
  }));
  if (bestPt) outline.push(bestPt);
}

const outlinePts = outline.map(([lon, lat]) => project(lon, lat));
let outlineD = `M${outlinePts[0][0]},${outlinePts[0][1]}`;
for (let i = 1; i < outlinePts.length; i++) {
  outlineD += ` L${outlinePts[i][0]},${outlinePts[i][1]}`;
}
outlineD += ' Z';

console.log('\n// Approximate state outline:');
console.log(`const ktOutline = "${outlineD}";`);

// Also output key city positions  
const cities = {
  'Bangalore': [77.5946, 12.9716],
  'Mysuru': [76.6394, 12.2958],
  'Mangaluru': [74.8560, 12.9141],
  'Hubli': [75.1240, 15.3647],
  'Belagavi': [74.4977, 15.8497],
  'Shivamogga': [75.5681, 13.9299],
  'Hassan': [76.0996, 13.0072],
  'Tumakuru': [77.1010, 13.3379],
};

console.log('\n// City positions on SVG:');
Object.entries(cities).forEach(([name, [lon, lat]]) => {
  const [x, y] = project(lon, lat);
  console.log(`  { name: '${name}', x: ${x}, y: ${y} },`);
});
