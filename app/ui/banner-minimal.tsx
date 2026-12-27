import Image from "next/image";

export default function MinimalBanner() {
  return (
    <div className="w-full h-25 flex flex-col items-center pt-10 md:pt-14 bg-background">
        <div className="relative w-32 h-5 md:w-48 md:h-7">
          <Image
            className="object-contain dark:invert"
            src="/branding/STARI-logo.png"
            alt="STARI LOGO"
            fill
            sizes="(min-width: 768px) 192px, 128px"
          />
        </div>
    </div>
  );
}