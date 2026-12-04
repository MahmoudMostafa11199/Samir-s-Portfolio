import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0E1116',
        borderRadius: 14,
      }}
    >
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          width: 56,
          height: 29,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: -1.6,
            color: '#E6EDF3',
          }}
        >
          SM
        </div>
        <svg
          width="34"
          height="19"
          viewBox="0 0 62 28"
          style={{ position: 'absolute', top: 0, left: 22 }}
        >
          <path
            d="M3 23 19 16l12 4L48 6"
            fill="none"
            stroke="#22C55E"
            strokeWidth="4"
            strokeLinecap="square"
          />
          <path
            d="m41 7 8-2 1 8"
            fill="none"
            stroke="#22C55E"
            strokeWidth="4"
            strokeLinecap="square"
          />
        </svg>
      </div>
    </div>,
    size,
  );
}
