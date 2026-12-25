import { ImageResponse } from 'next/og';
import React from 'react';

export const shareImageSize = { width: 1200, height: 630 };

/** Google Fonts sends TTF files here, the format this image needs. */
async function loadFont(family: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family}`
  ).then((response) => response.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error(`Could not find the font ${family}`);
  return fetch(url).then((response) => response.arrayBuffer());
}

/** Fixed pseudo-random numbers, so every build draws the same sky. */
const random = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

const stars = Array.from({ length: 90 }, (_, index) => ({
  x: random(index + 1) * shareImageSize.width,
  y: random(index + 200) * shareImageSize.height,
  radius: 0.8 + random(index + 400) * 1.4,
  opacity: 0.2 + random(index + 600) * 0.5,
}));

/** The same rising chart that the stars form on the home page. */
const line = [
  [800, 470],
  [890, 420],
  [980, 436],
  [1070, 376],
  [1150, 316],
];

export async function createShareImage({
  label,
  title,
  text,
}: {
  label?: string;
  title: string;
  text?: string;
}) {
  const [regular, bold, signature] = await Promise.all([
    loadFont('Inter:wght@400'),
    loadFont('Inter:wght@700'),
    loadFont('Mrs+Saint+Delafield'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px 56px',
          backgroundColor: 'black',
          color: 'white',
          fontFamily: 'Inter',
        }}
      >
        <svg
          width={shareImageSize.width}
          height={shareImageSize.height}
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {stars.map(({ x, y, radius, opacity }) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r={radius}
              fill='white'
              fillOpacity={opacity}
            />
          ))}
          <polyline
            points={line.map((point) => point.join(',')).join(' ')}
            fill='none'
            stroke='white'
            strokeOpacity={0.45}
            strokeWidth={1.5}
          />
          {line.map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r={13}
              fill='white'
              fillOpacity={0.12}
            />
          ))}
          {line.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={4.5} fill='white' />
          ))}
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {label && (
            <div style={{ fontSize: 28, color: '#a3a3a3', marginBottom: 24 }}>
              {label}
            </div>
          )}
          <div
            style={{
              fontSize: title.length > 20 ? 68 : 112,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              maxWidth: 980,
            }}
          >
            {title}
          </div>
          {text && (
            <div
              style={{
                fontSize: 34,
                lineHeight: 1.45,
                color: '#d4d4d4',
                marginTop: 24,
                maxWidth: 800,
              }}
            >
              {text}
            </div>
          )}
        </div>
        <div style={{ fontFamily: 'Signature', fontSize: 76 }}>
          Ratna Amalia Azzahra
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: 'Inter', data: regular, weight: 400 },
        { name: 'Inter', data: bold, weight: 700 },
        { name: 'Signature', data: signature, weight: 400 },
      ],
    }
  );
}
