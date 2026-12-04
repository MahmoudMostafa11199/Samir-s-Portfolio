import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Samir Mustafa | SEO Specialist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  // Put Samir's photo here (JPG, ideally under 500 KB)
  // const photo = await readFile(join(process.cwd(), 'public/images/samir.png'));
  // const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

  const photo = await readFile(join(process.cwd(), 'public/images/samir.png'));
  const photoSrc = `data:image/png;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 80px',
        background: '#0E1116',
        backgroundImage:
          'linear-gradient(#1A212B 1px, transparent 1px), linear-gradient(90deg, #1A212B 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        color: '#E6EDF3',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            width: 140,
            height: 72,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 48,
              fontWeight: 700,
              letterSpacing: -4,
            }}
          >
            SM
          </div>
          <svg
            width="84"
            height="48"
            viewBox="0 0 62 28"
            style={{ position: 'absolute', top: 0, left: 54 }}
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

        <div
          style={{
            display: 'flex',
            fontSize: 22,
            letterSpacing: 4,
            color: '#22C55E',
          }}
        >
          GLOBAL SEO
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 76,
            fontWeight: 700,
            marginTop: 12,
          }}
        >
          Samir Mustafa
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 34,
            color: '#22C55E',
            marginTop: 8,
          }}
        >
          SEO Specialist
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 26,
            color: '#8B98A8',
            marginTop: 28,
          }}
        >
          6+ years of experience
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 400,
          height: 480,
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 420,
            height: 420,
            borderRadius: 210,
            backgroundImage:
              'radial-gradient(circle, rgba(34,197,94,0.35) 0%, rgba(34,197,94,0) 70%)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          width={340}
          height={420}
          alt=""
          style={{
            objectFit: 'cover',
            borderRadius: 20,
            border: '2px solid #2A3340',
          }}
        />
      </div>
    </div>,
    size,
  );
}
