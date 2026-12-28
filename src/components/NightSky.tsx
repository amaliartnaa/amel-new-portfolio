import React from 'react';

const width = 1440;
const height = 420;

/** Fixed pseudo-random numbers keep the server and browser output the same. */
function random(seed: number) {
  let mixed = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
  mixed = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 0xffffffff;
}

/** Splits every slope in half and moves the middle, for a rocky outline. */
function createRidge(peaks: number[], roughness: number, seed: number) {
  let line = peaks;
  let shift = roughness;
  let next = seed;
  for (let round = 0; round < 5; round++) {
    const currentShift = shift;
    line = line.flatMap((y, index) => {
      if (index === line.length - 1) return [y];
      const middle = (y + line[index + 1]) / 2;
      return [y, middle + (random(next++) - 0.5) * currentShift];
    });
    shift *= 0.55;
  }
  const step = width / (line.length - 1);
  const points = line.map((y, x) => `${(x * step).toFixed(1)} ${y.toFixed(1)}`);
  return `M0 ${height}L${points.join('L')}L${width} ${height}Z`;
}

// Heights are measured from the top, so a smaller number is a higher peak.
const ridges = [
  {
    path: createRidge([190, 150, 175, 60, 130, 175, 120, 165, 145], 46, 11),
    color: '#3a3f6b',
  },
  {
    path: createRidge([170, 225, 240, 215, 250, 235, 195, 215, 150], 40, 211),
    color: '#23263f',
  },
  {
    path: createRidge([235, 280, 320, 345, 350, 335, 310, 270, 225], 34, 421),
    color: '#16171f',
  },
];

/** The night sky behind the top of the home page. */
export function NightSky() {
  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-[85vh] min-h-[36rem] bg-gradient-to-b from-[#0b0d1a] via-[#1a1f3d] to-[#4a4f86]'
    />
  );
}

/** A faint night sky at the top of the other pages. */
export function SkyGlow() {
  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70vh] bg-gradient-to-b from-[#1a1f3d] to-transparent'
    />
  );
}

/** Mountains at the end of every page, with a night sky behind them. */
export function MountainHorizon() {
  return (
    <div
      aria-hidden='true'
      className='relative h-72 overflow-hidden bg-gradient-to-b from-transparent to-[#4a4f86] md:h-[26rem]'
    >
      <Mountains id='horizon' className='h-3/4' />
    </div>
  );
}

/** Mountains that fade into the page. They cover the stars near the ground. */
export function Mountains({
  id,
  className,
}: {
  /** Keeps the gradient names unique when a page shows two of them. */
  id: string;
  className: string;
}) {
  return (
    <div
      aria-hidden='true'
      className={`pointer-events-none absolute inset-x-0 -bottom-px ${className}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio='xMidYMax slice'
        className='h-full w-full overflow-visible'
      >
        <defs>
          {ridges.map(({ color }, index) => (
            <linearGradient
              key={color}
              id={`${id}-${index}`}
              gradientUnits='userSpaceOnUse'
              x1='0'
              x2='0'
              y1='60'
              y2={height}
            >
              <stop offset='0.1' stopColor={color} />
              <stop offset='0.95' stopColor='hsl(var(--background))' />
            </linearGradient>
          ))}
        </defs>
        {ridges.map(({ path }, index) => (
          <path key={index} d={path} fill={`url(#${id}-${index})`} />
        ))}
      </svg>
    </div>
  );
}
