import { useState } from "react";

// How we estimate the distance
const SCREEN_METERS = 0.14;   // A phone screen is about 14 cm tall
const SECONDS_PER_SCREEN = 5; // one new screen every 5 seconds
const EVEREST_METERS = 8849;

// Hours a day -> meters in a whole year
function metersInAYear(hours: number) {
  const secondsPerDay = hours * 60 * 60;
  const screensPerDay = secondsPerDay / SECONDS_PER_SCREEN;
  return screensPerDay * SCREEN_METERS * 365;
}

// 850 -> "850 m" and 73584 -> "73.6km"
function formatDistance(meters: number) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function App() {
  const [hours, setHours] = useState(2);

  // These are calculated again every time "hours" changes
  const meters = metersInAYear(hours);
  const everests = (meters / EVEREST_METERS).toFixed(1);

  return (
    <main>
      <h1>How far did your thumb travel in 2026?</h1>

      <div className="box">
        <label htmlFor="hours">
          I scroll about <strong>{hours} {hours === 1 ? "hour" : "hours"} a day</strong>
        </label>
        <input
          id="hours"
          type="range"
          min="0.5"
          max="12"
          step="0.5"
          value={hours}
          onChange={(event) => setHours(Number(event.target.value))}
        />
        <small>Estimate: one 14 cm phone screen every 5 seconds, every day.</small>
      </div>

      <p className="total">{formatDistance(meters)}</p>
      <p>That's about {everests} Mount Everests.</p>
    </main>

  );
}

export default App;
