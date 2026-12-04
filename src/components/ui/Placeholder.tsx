import { cn } from '@/libs/utils';
import Image from 'next/image';

type Props = {
  label?: string;
  image?: string;
  alt?: string;
  sizes?: string;
  className?: string;
};

export default async function Placeholder({
  label,
  image,
  alt = '',
  sizes = '(min-width: 1200px) 1200px, 100vw',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-placeholder text-[13px] text-muted',
        className,
      )}
    >
      {image ? (
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        label
      )}
    </div>
  );
}
