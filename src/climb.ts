// The places we pass on the way up, from low to high
export const places = [
  { name: "Your house", meters: 8 },
  { name: "Eiffel Tower", meters: 330 },
  { name: "Burj Khalifa", meters: 828 },
  { name: "Chimborazo", meters: 6263 },
  { name: "Mount Everest", meters: 8849 },
  { name: "Passenger jet", meters: 11000 },
  { name: "Weather balloon", meters: 30000 },
  { name: "Shooting stars", meters: 80000 },
  { name: "Edge of space", meters: 100000 },
  { name: "Space station", meters: 400000 },
];

// How many pixels you scroll between one place and the next
export const GAP = 700;

// Every height we stop at: the ground, the places you reach, and your total
export function getStops(total: number) {
  const reached = places.map((p) => p.meters).filter((m) => m < total);
  return [0, ...reached, total];
}

// Pixels scrolled -> meters climbed
export function heightAt(scrollY: number, stops: number[]) {
  const last = stops.length - 1;
  const position = Math.min(Math.max(scrollY / GAP, 0), last); // 2.5 = between stops 2 and 3
  const i = Math.min(Math.floor(position), last - 1);
  const t = position - i;                                      // 0.5 = halfway

  const from = stops[i];
  const to = stops[i + 1];
  if (from === 0) return to * t;
  return from * Math.pow(to / from, t); // multiply, don't add: heights grow very fast
}

// The color of the sky at some heights
const sky = [
  { meters: 0, color: [158, 220, 247] },
  { meters: 9000, color: [63, 148, 209] },
  { meters: 20000, color: [35, 99, 168] },
  { meters: 50000, color: [20, 58, 117] },
  { meters: 100000, color: [10, 26, 63] },
  { meters: 500000, color: [6, 11, 31] },
];

// Finds the two nearest colors and mixes them
export function skyColor(meters: number) {
  let i = 0;
  while (i < sky.length - 2 && meters > sky[i + 1].meters) i++;
  const a = sky[i];
  const b = sky[i + 1];
  const t = Math.min(1, (meters - a.meters) / (b.meters - a.meters));
  const mixed = a.color.map((value, k) => Math.round(value + (b.color[k] - value) * t));
  return `rgb(${mixed.join(", ")})`;
}

// Title for each distance
export function getRank(total: number) {
  if (total < 20000) return "Casual hiker";
  if (total < 50000) return "Cloud tourist";
  if (total < 100000) return "Edge-of-space climber";
  if (total < 400000) return "Thumb astronaut";
  return "Officially in orbit";
}
