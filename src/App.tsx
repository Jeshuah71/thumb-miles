import { useEffect, useState} from "react";
import { GAP, getStops, heighAt, places, skyColor } from "./climb";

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
  const [scrollY, setScrollY] = useState(0);

  // Listen to the scroll for as long as the page is open
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const total = metersInAYear(hours);
  const everest = (total / EVEREST_METERS).toFixed(1);

  const stops = getStops(total);
  const climbPixels = (stops.length -1) * GAP;
  const height = heighAt(scrollY, stops);
  const next = places.find((place) => place.meters > height && place.meters < total);

  const atStart = scrollY < 80;
  const atEnd = scrollY > climbPixels - 80;



  return (
    // This tall, empty box is what makes the page scroll
    <div style={{ height: `calc(100vh + ${climbPixels}px)`}}>
      {/* The stage never moves: only what is inside it changes */}
      <main className="stage" style={{ background: skyColor(height) }}>
        {atStart && (
          <section>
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
            <p><strong>Scroll to start climbing</strong></p>
          </section>
        )}

        {!atStart && !atEnd && (
          <div className="meter">
            <strong>{formatDistance(height)}</strong>
            {next ? `Next: ${next.name}` : "Almost at your number"}
          </div>
        )}

        {atEnd && (
          <section className="box">
            <p>In 2026, my thumb climbed</p>
            <p className="total">{formatDistance(total)}</p>
            <p>That's about {everests} Mount Everests. I never left the couch.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
