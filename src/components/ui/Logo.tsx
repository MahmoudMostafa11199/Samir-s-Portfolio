import Image from 'next/image';

export default function Logo() {
  return (
    <>
      {/* <span className="logo" role="img" aria-label="Samir Mustafa">
      <span>SM</span>
      <svg viewBox="0 0 62 28" aria-hidden="true">
        <path d="M3 23 19 16l12 4L48 6"></path>
        <path d="m41 7 8-2 1 8"></path>
      </svg>
    </span> */}

      <Image
        src="/images/logo.png"
        alt="Samir Mustafa"
        width={62}
        height={62}
        className="block size-15.5 dark:hidden"
      />
      <Image
        src="/images/logo-dark.png"
        alt="Samir Mustafa"
        width={62}
        height={62}
        className="hidden size-15.5 dark:block"
      />
    </>
  );
}
