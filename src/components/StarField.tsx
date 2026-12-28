import type { CSSProperties } from 'react';

// Seeded positions keep server rendering and browser hydration identical.
function seededValue(seed: number) {
  let mixed = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
  mixed = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 0xffffffff;
}

const stars = Array.from({ length: 120 }, (_, index) => ({
  size: 0.8 + seededValue(index * 7 + 1) * 1.8,
  x: seededValue(index * 7 + 2) * 100,
  y: seededValue(index * 7 + 3) * 100,
  opacity: 0.25 + seededValue(index * 7 + 4) * 0.65,
  duration: 3 + seededValue(index * 7 + 5) * 5,
  delay: -seededValue(index * 7 + 6) * 8,
}));

const shootingStars = [
  {
    x: '38%',
    y: '7%',
    delay: '2s',
    angle: '-28deg',
    travelX: '-32vw',
    travelY: '17vw',
    width: '6rem',
  },
  {
    x: '94%',
    y: '18%',
    delay: '8s',
    angle: '-40deg',
    travelX: '-42vw',
    travelY: '35vw',
    width: '9rem',
  },
  {
    x: '67%',
    y: '39%',
    delay: '14s',
    angle: '-32deg',
    travelX: '-38vw',
    travelY: '24vw',
    width: '7rem',
  },
  {
    x: '31%',
    y: '55%',
    delay: '20s',
    angle: '-45deg',
    travelX: '-28vw',
    travelY: '28vw',
    width: '5rem',
  },
  {
    x: '88%',
    y: '72%',
    delay: '26s',
    angle: '-24deg',
    travelX: '-40vw',
    travelY: '18vw',
    width: '8rem',
  },
];

/** Sits behind the content, so the parent needs the `isolate` class. */
export default function StarField() {
  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
    >
      {stars.map((star, index) => (
        <span
          key={index}
          className={`absolute rounded-full bg-white motion-safe:animate-twinkle ${
            index >= 72 ? 'hidden sm:block' : ''
          }`}
          style={{
            width: star.size,
            height: star.size,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      {shootingStars.map((star) => (
        <span
          key={star.delay}
          className='absolute h-px rounded-full bg-gradient-to-r from-white via-white/50 to-transparent opacity-0 motion-safe:animate-shooting-star'
          style={
            {
              left: star.x,
              top: star.y,
              width: star.width,
              animationDelay: star.delay,
              '--shooting-angle': star.angle,
              '--shooting-x': star.travelX,
              '--shooting-y': star.travelY,
            } as CSSProperties
          }
        >
          <span className='absolute -top-px left-0 h-[3px] w-[3px] rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]' />
        </span>
      ))}
    </div>
  );
}
