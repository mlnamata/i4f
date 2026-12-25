/** Ruka s mobilem, na displeji je skutečná obrazovka hry (public/img/displej.webp). */
export function Ruka({ className = "", first }: { className?: string; first?: boolean }) {
  return (
    <div className={`relative ${className}`}>
      <img
        src="/img/displej.webp"
        alt="Obrazovka hry: rozbitý mobil a tři možnosti, co s ním."
        width={560}
        height={1196}
        loading={first ? "eager" : "lazy"}
        className="absolute left-[18.4%] top-[1%] h-[47.8%] w-[33.6%] rounded-[8%/4%] object-cover object-top"
      />
      <img
        src="/img/ruka-900.webp"
        srcSet="/img/ruka-480.webp 480w, /img/ruka-900.webp 900w"
        sizes="(min-width: 1024px) 40vw, 90vw"
        alt=""
        width={900}
        height={1335}
        loading={first ? "eager" : "lazy"}
        className="relative w-full"
      />
    </div>
  );
}
