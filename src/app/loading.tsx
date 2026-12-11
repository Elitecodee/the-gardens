import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[65vh] w-full flex-col items-center justify-center bg-ivory px-6 py-20"
    >
      <div className="animate-pulse flex flex-col items-center gap-4">
        <Image
          src="/images/logo.png"
          alt="The Garden Ikoyi"
          width={140}
          height={82}
          priority
          className="h-16 w-auto object-contain opacity-85"
        />
        <span className="h-[2px] w-20 rounded-full bg-canopy/20 overflow-hidden" />
      </div>
    </div>
  );
}
