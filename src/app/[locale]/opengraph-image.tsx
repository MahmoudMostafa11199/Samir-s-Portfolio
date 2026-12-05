import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Samir Mustafa | SEO Specialist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Props = { params: Promise<{ locale: string }> };

export default async function OpengraphImage({ params }: Props) {
  const { locale } = await params;
  const file =
    locale === 'ar' ? 'og-image-light-ar.jpeg' : 'og-image-light.jpeg';

  const image = await readFile(join(process.cwd(), 'public/images', file));
  const photoSrc = `data:image/jpeg;base64,${image.toString('base64')}`;

  return new ImageResponse(
    <div style={{ display: 'flex', height: '100%', width: '100%' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photoSrc} width={1200} height={630} alt="" />
    </div>,
    size,
  );
}
