import Image from "next/image";

export const fitroStillMark = "/images/fitro-running-pin-still.webp";

export function RunningMark({ size, className }: { size: number; className?: string }) {
  return (
    <picture className={className}>
      <source media="(prefers-reduced-motion: reduce)" type="image/webp" srcSet={fitroStillMark} />
      <source type="image/webp" srcSet="/images/fitro-running-pin.webp" />
      <Image className="object-contain" src="/images/fitro-mark.svg" width={size} height={size} alt="" unoptimized />
    </picture>
  );
}

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="فیت‌رو، خانه">
      <RunningMark className="brand-mark" size={42} />
      <span className="brand-copy" aria-hidden="true">
        <span className="brand-wordmark" dir="ltr">FITRO</span>
        <span className="brand-tagline">همه باشگاه‌ها، یک عضویت</span>
      </span>
      <span className="brand-slogan" lang="en" dir="ltr" aria-hidden="true">MORE<br />THAN A<br />GYM</span>
    </a>
  );
}
