'use client';

import { useReducedMotion } from 'framer-motion';
import React, { useEffect, useRef } from 'react';

type Point = readonly [x: number, y: number];
type Edge = readonly [from: number, to: number];
type Shape = { points: Point[]; edges: Edge[] };

/** Places evenly spaced stars along a line and connects them in order. */
function addPath(shape: Shape, corners: Point[], starsPerSide: number) {
  corners.forEach((corner, index) => {
    const previous = corners[index - 1];
    if (!previous) {
      shape.points.push(corner);
      return;
    }
    for (let step = 1; step <= starsPerSide; step++) {
      const share = step / starsPerSide;
      shape.points.push([
        previous[0] + (corner[0] - previous[0]) * share,
        previous[1] + (corner[1] - previous[1]) * share,
      ]);
      const last = shape.points.length - 1;
      shape.edges.push([last - 1, last]);
    }
  });
}

// Both shapes use a box from -1 to 1 and must have the same number of stars.
/** The code symbol </>, for software. */
const codeShape: Shape = { points: [], edges: [] };
addPath(
  codeShape,
  [
    [-0.5, -0.5],
    [-1, 0],
    [-0.5, 0.5],
  ],
  6
); // 13 stars
addPath(
  codeShape,
  [
    [0.18, -0.62],
    [-0.18, 0.62],
  ],
  8
); // 9 stars
addPath(
  codeShape,
  [
    [0.5, -0.5],
    [1, 0],
    [0.5, 0.5],
  ],
  6
); // 13 stars

/** Bars with a rising line above them, for data. */
const chartShape: Shape = { points: [], edges: [] };
[0.35, 0.15, 0.22, -0.08, -0.3].forEach((top, index) => {
  const x = -0.9 + index * 0.45;
  addPath(
    chartShape,
    [
      [x, 0.65],
      [x, top],
    ],
    3
  ); // 4 stars each
});
addPath(
  chartShape,
  [
    [-0.9, 0.05],
    [-0.45, -0.2],
    [0, -0.12],
    [0.45, -0.42],
    [0.9, -0.68],
  ],
  3
); // 13 stars
addPath(
  chartShape,
  [
    [-1.05, 0.65],
    [1.05, 0.65],
  ],
  1
); // 2 stars

const starCount = codeShape.points.length;

/** Fixed pseudo-random numbers, so the stars start in the same places. */
const random = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

const ramp = (value: number, start: number, end: number) => {
  const share = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return share * share * (3 - 2 * share);
};

const pointerRadius = 110;

/**
 * Loose stars gather into </>, then rearrange into a chart while the page
 * scrolls. They move away from the pointer and scatter on a click or tap.
 */
export default function ConstellationTransition() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!section || !canvas || !context) return;

    const stars = Array.from({ length: starCount }, (_, index) => ({
      x: 0,
      y: 0,
      speedX: 0,
      speedY: 0,
      size: 1.4 + random(index + 1) * 1.6,
    }));
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let pointer: { x: number; y: number } | null = null;

    const getProgress = () => {
      if (reduceMotion) return 1;
      const box = section.getBoundingClientRect();
      return (window.innerHeight - box.top) / box.height;
    };

    const getTarget = (index: number, toCode: number, toChart: number) => {
      const scale = Math.min(width * 0.4, height * 0.42, 380);
      const place = ([x, y]: Point) => [
        width / 2 + x * scale,
        height / 2 + y * scale,
      ];
      const loose = [
        random(index + 50) * width,
        (0.04 + random(index + 100) * 0.92) * height,
      ];
      const code = place(codeShape.points[index]);
      const chart = place(chartShape.points[index]);
      return [0, 1].map((axis) => {
        const gathered = loose[axis] + (code[axis] - loose[axis]) * toCode;
        return gathered + (chart[axis] - gathered) * toChart;
      });
    };

    const drawEdges = (edges: Edge[], opacity: number) => {
      if (opacity <= 0) return;
      context.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.45})`;
      context.beginPath();
      edges.forEach(([from, to]) => {
        context.moveTo(stars[from].x, stars[from].y);
        context.lineTo(stars[to].x, stars[to].y);
      });
      context.stroke();
    };

    const draw = (time: number, jump = false) => {
      const seconds = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;
      const progress = getProgress();
      const toCode = ramp(progress, 0.25, 0.5);
      const toChart = ramp(progress, 0.6, 0.78);

      context.clearRect(0, 0, width, height);
      stars.forEach((star, index) => {
        const [targetX, targetY] = getTarget(index, toCode, toChart);
        if (jump) {
          star.x = targetX;
          star.y = targetY;
          return;
        }
        let pushX = (targetX - star.x) * 110;
        let pushY = (targetY - star.y) * 110;
        if (pointer) {
          const dx = star.x - pointer.x;
          const dy = star.y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, 1 - distance / pointerRadius) * 9000;
          pushX += (dx / distance) * force;
          pushY += (dy / distance) * force;
        }
        const drag = Math.exp(-13 * seconds);
        star.speedX = (star.speedX + pushX * seconds) * drag;
        star.speedY = (star.speedY + pushY * seconds) * drag;
        star.x += star.speedX * seconds;
        star.y += star.speedY * seconds;
      });

      context.lineWidth = 1;
      drawEdges(
        codeShape.edges,
        ramp(progress, 0.42, 0.52) * (1 - ramp(progress, 0.6, 0.65))
      );
      drawEdges(chartShape.edges, ramp(progress, 0.73, 0.8));

      stars.forEach((star, index) => {
        const twinkle = reduceMotion
          ? 1
          : 0.75 + 0.25 * Math.sin(time / 700 + index * 1.7);
        context.fillStyle = `rgba(255, 255, 255, ${0.1 * twinkle})`;
        context.beginPath();
        context.arc(star.x, star.y, star.size * 3.2, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
        context.beginPath();
        context.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        context.fill();
      });
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now(), true);
    });
    resizeObserver.observe(canvas);

    // The animation runs only while the stars are on the screen.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !reduceMotion) {
        lastTime = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    visibilityObserver.observe(section);

    const getPosition = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') pointer = getPosition(event);
    };
    const handleLeave = () => {
      pointer = null;
    };
    const handleClick = (event: MouseEvent) => {
      const { x, y } = getPosition(event as PointerEvent);
      stars.forEach((star, index) => {
        const angle =
          Math.atan2(star.y - y, star.x - x) + (random(index + 200) - 0.5);
        const speed = 900 + random(index + 300) * 1400;
        star.speedX += Math.cos(angle) * speed;
        star.speedY += Math.sin(angle) * speed;
      });
    };
    canvas.addEventListener('pointermove', handleMove);
    canvas.addEventListener('pointerleave', handleLeave);
    canvas.addEventListener('click', handleClick);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerleave', handleLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, [reduceMotion]);

  return (
    <div
      ref={sectionRef}
      aria-hidden='true'
      className='relative h-[240vh] motion-reduce:h-[70vh]'
    >
      <canvas
        ref={canvasRef}
        className='sticky top-0 block h-screen w-full motion-reduce:h-full'
      />
    </div>
  );
}
