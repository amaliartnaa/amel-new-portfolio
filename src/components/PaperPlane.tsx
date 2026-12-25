// A paper plane seen from behind, flying away to the upper right.
export default function PaperPlane({ className }: { className?: string }) {
  return (
    <svg
      viewBox='40 20 340 280'
      fill='none'
      aria-hidden='true'
      className={className}
    >
      <defs>
        <linearGradient
          id='plane-trail'
          x1='-135'
          y1='0'
          x2='160'
          y2='0'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#fff' stopOpacity='0' />
          <stop offset='0.35' stopColor='#fff' stopOpacity='0.6' />
          <stop offset='1' stopColor='#fff' stopOpacity='0.4' />
        </linearGradient>
        <linearGradient id='plane-left-wing' x1='0' y1='1' x2='1' y2='0'>
          <stop stopColor='#fff' />
          <stop offset='1' stopColor='#c4c4c4' />
        </linearGradient>
        <linearGradient id='plane-right-wing' x1='1' y1='1' x2='0' y2='0'>
          <stop stopColor='#d4d4d4' />
          <stop offset='1' stopColor='#8a8a8a' />
        </linearGradient>
      </defs>
      <path
        d='M160 286C140 322 80 340 20 346C-22 350 -60 370 -60 394C-60 418 -24 418 -24 394C-24 366 -80 376 -135 440'
        className='translate-y-3 md:translate-y-0'
        stroke='url(#plane-trail)'
        strokeWidth='2'
        strokeLinecap='round'
        strokeDasharray='6 9'
      />
      <g className='opacity-40 motion-safe:animate-plane-float'>
        <g transform='translate(215 165) rotate(24)'>
          <path d='M20 -140L-26 52L0 122Z' fill='#404040' />
          <path d='M20 -140L0 122L26 50Z' fill='#6b6b6b' />
          <path d='M20 -140L-165 40L-26 52Z' fill='url(#plane-left-wing)' />
          <path d='M20 -140L26 50L150 28Z' fill='url(#plane-right-wing)' />
        </g>
      </g>
    </svg>
  );
}
