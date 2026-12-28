/// this is the climber
export function Thumb({ helmet }: { helmet: boolean }) {
  return (
    <svg viewBox="0 0 120 160" role="img" aria-label="A thumb with a backpack climbing a rope">

      {/*legs and arms*/}
      <g fill="none" stroke="#e0a21b" strokeWidth="10" strokeLinecap="round">
        <path d="M54 142 L48 156 M80 142 L90 154" />
        <path d="M92 92 L106 72 M90 112 L108 106" />
      </g>
      {/* backpack */}
      <rect x="10" y="66" width="38" height="58" rx="14" fill="#e5383b" />
      <rect x="6" y="94" width="24" height="24" rx="8" fill="#a4161a" />
      {/* body, shadow and nail */}
      {/* body, shadow and nail */}
      <path d="M36 146 V54 a31 36 0 0 1 62 0 v92 q-31 9 -62 0 Z" fill="#ffc83d" />
      <path d="M84 26 a31 36 0 0 1 14 28 v92 q-9 3 -18 4 8 -60 4 -124 Z" fill="#f0ab22" />
      <rect x="49" y="24" width="34" height="30" rx="15" fill="#ffe9b3" />
      <path d="M40 72 q-6 24 4 48" fill="none" stroke="#a4161a" strokeWidth="7" />
      {/* face */}
      <circle cx="56" cy="80" r="6" fill="#14213d" />
      <circle cx="80" cy="80" r="6" fill="#14213d" />
      <circle cx="58" cy="78" r="2" fill="white" />
      <circle cx="82" cy="78" r="2" fill="white" />
      <path d="M58 95 q10 10 20 0" fill="none" stroke="#14213d" strokeWidth="5" strokeLinecap="round" />
      {helmet && (
        <g>
          <circle cx="67" cy="66" r="55" fill="#cfefff" fillOpacity="0.28" stroke="white" strokeWidth="5" />
          <path d="M34 40 q12 -18 30 -20" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

// Shows the drawing that matches a place's name
export function Landmark({ name }: { name: string }) {
  switch (name) {
    case "Your house":
      return (
        <svg viewBox="0 0 340 268">
          <path d="M30 120 170 0l140 120Z" fill="#c1443c" />
          <path d="M58 118h224v150H58Z" fill="#fff3dc" />
          <path d="M214 118h68v150h-68Z" fill="#ead9b8" />
          <path d="M148 186h46v82h-46Z" fill="#7a4a2b" />
          <path d="M80 150h44v40H80ZM222 150h40v40h-40Z" fill="#5fb3d9" />
        </svg>
      );
    case "Eiffel Tower":
      return (
        <svg viewBox="0 0 340 460" className="tall">
          <g fill="none" stroke="#7a5236" strokeWidth="13">
            <path d="M170 0v60M160 60q-10 180-90 400M180 60q10 180 90 400" />
            <path d="M144 180h52M122 290h96M150 180l58 110M190 180l-58 110M130 290l110 130M210 290 100 420" strokeWidth="8" />
          </g>
        </svg>
      );
    case "Burj Khalifa":
      return (
        <svg viewBox="0 0 340 460" className="tall">
          <path d="M166 0h8v90h-8Z" fill="#dfe9f1" />
          <path d="M152 90h36v90h22v110h24v200H106V290h24V180h22Z" fill="#8fa9bd" />
          <path d="M170 90h18v90h22v110h24v200h-64Z" fill="#6f8ba1" />
        </svg>
      );
    case "Chimborazo":
      return (
        <svg viewBox="0 0 340 460" className="tall">
          <path d="M-60 460 150 20q20-34 44 0L400 460Z" fill="#5b7fa3" />
          <path d="M194 20 400 460H230L200 200Z" fill="#46688b" />
          <path d="M96 134 150 20q20-34 44 0l62 122-34 24-30-34-30 40-32-34Z" fill="white" />
        </svg>
      );
    case "Mount Everest":
      return (
        <svg viewBox="0 0 340 460" className="tall">
          <path d="M-40 460 160 0l70 90 40-30 140 400Z" fill="#6d7f99" />
          <path d="M160 0l70 90 40-30 140 400H200Z" fill="#54647d" />
          <path d="M104 130 160 0l70 90 40-30 26 74-40 30-34-40-32 44-36-40-22 26Z" fill="white" />
        </svg>
      );
    case "Passenger jet":
      return (
        <svg viewBox="0 0 340 160">
          <path d="M20 74q0-22 60-22h190q50 0 62 26-12 22-62 22H90Q20 100 20 74Z" fill="white" />
          <path d="M20 78q14 22 70 22h180q50 0 62-22Z" fill="#c9d6e2" />
          <path d="M30 56 10 8h30l44 46Z" fill="#e5383b" />
          <path d="M200 82 120 150h36l90-66Z" fill="#9fb3c6" />
          <g fill="#14213d">
            <circle cx="150" cy="70" r="5" />
            <circle cx="175" cy="70" r="5" />
            <circle cx="200" cy="70" r="5" />
            <circle cx="225" cy="70" r="5" />
            <circle cx="250" cy="70" r="5" />
          </g>
        </svg>
      );
    case "Weather balloon":
      return (
        <svg viewBox="0 0 340 350">
          <ellipse cx="170" cy="110" rx="92" ry="108" fill="#f7f1e3" />
          <path d="M200 8a92 108 0 0 1 0 204 120 130 0 0 0 0-204" fill="#d9cfb8" />
          <path d="M170 218v90" stroke="white" strokeWidth="4" />
          <path d="M146 308h48v40h-48Z" fill="#e5383b" />
        </svg>
      );
    case "Shooting stars":
      return (
        <svg viewBox="0 0 340 160">
          <g strokeLinecap="round">
            <path d="M60 40 230 150" stroke="#ffb703" strokeWidth="10" />
            <path d="M130 86 230 150" stroke="white" strokeWidth="14" />
            <path d="M160 10 290 90" stroke="#ffb703" strokeWidth="7" />
            <path d="M220 48 290 90" stroke="white" strokeWidth="10" />
          </g>
        </svg>
      );
    case "Edge of space":
      return (
        <svg viewBox="0 0 340 280">
          <path d="M0 6h340" stroke="white" strokeWidth="6" strokeDasharray="18 14" />
          <circle cx="210" cy="180" r="84" fill="#d8dee9" />
          <path d="M240 102a84 84 0 0 1 0 156 110 110 0 0 0 0-156" fill="#aab4c5" />
          <circle cx="180" cy="160" r="16" fill="#aab4c5" />
          <circle cx="216" cy="212" r="11" fill="#aab4c5" />
        </svg>
      );
    case "Space station":
      return (
        <svg viewBox="0 0 340 180">
          <path d="M20 90h300" stroke="#cbd5e1" strokeWidth="12" />
          <path d="M20 20h54v140H20ZM88 20h36v140H88ZM216 20h36v140h-36ZM266 20h54v140h-54Z" fill="#2f6fc0" />
          <rect x="136" y="56" width="68" height="70" rx="16" fill="white" />
        </svg>
      );
    default:
      return null;
  }
}

export function Cloud() {
  return (
    <svg viewBox="0 0 190 70">
      <path d="M20 66a20 20 0 0 1 4-40 34 34 0 0 1 62-10 28 28 0 0 1 48 12 20 20 0 0 1 36 38Z" fill="white" />
    </svg>
  );
}

// 80 stars in places that look random but never change
const stars = Array.from({ length: 80 }, (_, i) => {
  const spread = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5) % 100;
  return { x: spread(i + 1), y: spread(i + 200), r: 1 + (i % 3) * 0.6 };
});

export function Stars({ opacity }: { opacity: number }) {
  return (
    <svg className="stars" style={{ opacity }} aria-hidden="true">
      {stars.map((star, i) => (
        <circle key={i} cx={`${star.x}%`} cy={`${star.y}%`} r={star.r} fill="white" />
      ))}
    </svg>
  );
}
