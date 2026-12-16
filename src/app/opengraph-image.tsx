import { ImageResponse } from 'next/og';

export const alt = 'Ipsita Rao · Full-stack developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BANDS = [
  { left: 760, width: 54, color: '#9CC8E8', opacity: 0.28 },
  { left: 836, width: 12, color: '#D9B36A', opacity: 0.6 },
  { left: 872, width: 30, color: '#E8A3AE', opacity: 0.3 },
  { left: 930, width: 4, color: '#A9C9A4', opacity: 0.7 },
];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        position: 'relative',
        background: '#4A1426',
        color: '#F5EDE2',
        fontFamily: 'serif',
      }}
    >
      {BANDS.map((b) => (
        <div
          key={b.left}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: b.left,
            width: b.width,
            background: b.color,
            opacity: b.opacity,
          }}
        />
      ))}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          position: 'relative',
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: '#9CC8E8' }}>
          FULL-STACK DEVELOPER · NYC &amp; JERSEY CITY
        </div>
        <div style={{ display: 'flex', fontSize: 120, marginTop: 24, lineHeight: 1 }}>
          Ipsita Rao<span style={{ color: '#D9B36A' }}>.</span>
        </div>
        <div style={{ fontSize: 36, marginTop: 28, color: 'rgba(245,237,226,.82)', maxWidth: 720 }}>
          React, TypeScript and Node.js, from product interfaces to AI features.
        </div>
      </div>
    </div>,
    size,
  );
}
