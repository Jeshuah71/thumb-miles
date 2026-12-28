import { GAP, places } from "./climb";
import { Cloud, Landmark, Stars, Thumb } from "./Drawings";

type WorldProps = {
  scrollY: number;
  height: number;   // meters climbed right now
  total: number;    // meters at the end
};

function World({ scrollY, height, total }: WorldProps) {
  const reached = places.filter((place) => place.meters < total);
  const ropeLength = (reached.length + 1) * GAP + 200;

  // The thumb swings a little while you scroll
  const swing = Math.sin(scrollY / 46);

  return (
    <>
      {/* Stars start to show at 15 km and are fully bright at 75 km */}
      <Stars opacity={Math.min(1, Math.max(0, (height - 15000) / 60000))} />

      {/* Everything in the world goes DOWN as you scroll, so the thumb seems to go UP */}
      <div className="world" style={{ transform: `translateY(${scrollY}px)` }}>
        <div className="ground" />
        <div className="rope" style={{ height: ropeLength, opacity: Math.min(1, scrollY / 200) }} />

        {[1.4, 1.9, 2.5, 3.1, 3.6, 4.3].map((spot, i) => (
          <div key={spot} className="cloud" style={{ bottom: spot * GAP, left: `${(i * 37) % 75}%` }}>
            <Cloud />
          </div>
        ))}

        {reached.map((place, i) => (
          <div
            key={place.name}
            // One on the right, the next one on the left...
            className={`landmark ${i % 2 === 0 ? "right" : "left"}`}
            // The house stands on the ground. For the others, the top is at their height
            style={i === 0 ? { bottom: 0 } : { top: -(i + 1) * GAP }}
          >
            {/* The house label waits until you start climbing */}
            {(i > 0 || scrollY > 80) && (
              <p>
                <strong>{place.name}</strong>
                {place.meters < 10000
                  ? `${place.meters.toLocaleString("en")} m`
                  : `about ${place.meters / 1000} km`}
              </p>
            )}
            <Landmark name={place.name} />
          </div>
        ))}
      </div>

      {/* The thumb stays in the same place on the screen */}
      <div className="thumb" style={{ transform: `translateY(${swing * 5}px) rotate(${swing * 4}deg)` }}>
        <Thumb helmet={height > 12000} />
      </div>
    </>
  );
}

export default World;
