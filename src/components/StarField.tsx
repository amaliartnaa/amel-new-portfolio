const stars = Array.from({ length: 20 }, (_, index) => ({
  size: 1 + (index % 3) * 0.5,
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 100,
  opacity: 0.5 + (index % 6) * 0.1,
  duration: 2 + (index % 4),
}));

export default function StarField() {
  return (
    <div aria-hidden='true' className='pointer-events-none absolute inset-0'>
      {stars.map((star, index) => (
        <span
          key={index}
          className='absolute rounded-full bg-white motion-safe:animate-twinkle'
          style={{
            width: star.size,
            height: star.size,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
