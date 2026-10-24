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
  { x: '85%', y: '8%', delay: '3s' },
  { x: '65%', y: '22%', delay: '13s' },
  { x: '95%', y: '36%', delay: '23s' },
];

export default function StarField() {
  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 overflow-hidden'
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
          className='absolute h-px w-24 rounded-full bg-gradient-to-r from-white via-white/50 to-transparent opacity-0 motion-safe:animate-shooting-star sm:w-40'
          style={{
            left: star.x,
            top: star.y,
            animationDelay: star.delay,
          }}
        >
          <span className='absolute -top-px left-0 h-[3px] w-[3px] rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]' />
        </span>
      ))}
    </div>
  );
}
