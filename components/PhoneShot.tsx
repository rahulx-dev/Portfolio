import Image from "next/image";

interface PhoneShotProps {
  src?: string;
  alt?: string;
  teaserTitle?: string;
  teaserSubtitle?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
}

export default function PhoneShot({
  src,
  alt = "App Screenshot",
  teaserTitle,
  teaserSubtitle,
  className = "",
  priority = false,
  sizes = "(max-width: 640px) 190px, (max-width: 768px) 220px, 280px",
  fit = "cover",
}: PhoneShotProps) {
  return (
    <div
      className={`relative rounded-[2.2rem] p-2 bg-[#000000] border border-[#2A2A2A] shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.06)_inset] transition-transform duration-500 ease-out ${className}`}
    >
      <div
        className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#050505] rounded-full z-20 flex items-center justify-end pr-2.5 border border-[#222222]"
        aria-hidden="true"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#151515] border border-[#333333]" />
      </div>

      <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden bg-[#0B0B0B] flex items-center justify-center">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className={`${fit === "contain" ? "object-contain" : "object-cover object-top"} select-none pointer-events-none`}
          />
        ) : (
          <div className="w-full h-full bg-[#0E0E0E] flex flex-col justify-between p-4 pt-8 text-left select-none">
            <div>
              <span className="font-mono-label text-[10px] text-[#A3E635] tracking-widest block mb-1">
                {teaserSubtitle || "COMING SOON"}
              </span>
              <span className="font-heading text-2xl font-bold text-white tracking-tight uppercase block">
                {teaserTitle || "ARISE"}
              </span>
            </div>

            <div className="space-y-2 my-auto py-2">
              <div className="bg-[#161616] border border-[#262626] p-2.5 rounded-lg">
                <div className="flex items-center justify-between text-[10px] font-mono-label text-[#C8C8C8] mb-1.5">
                  <span>DAILY GOAL</span>
                  <span className="text-[#A3E635]">READY</span>
                </div>
                <div className="w-full h-1.5 bg-[#262626] rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-[#A3E635]" />
                </div>
              </div>

              <div className="bg-[#161616] border border-[#262626] p-2.5 rounded-lg flex items-center justify-between">
                <span className="text-[10px] font-mono-label text-[#D4D4D4]">WORKOUT GATE</span>
                <span className="text-[10px] font-mono-label text-[#A3E635]">ACTIVE</span>
              </div>

              <div className="bg-[#161616] border border-[#262626] p-2.5 rounded-lg flex items-center justify-between">
                <span className="text-[10px] font-mono-label text-[#B5B5B5]">LOCKED APPS</span>
                <span className="text-[10px] font-mono-label text-[#B5B5B5]">GATED</span>
              </div>
            </div>

            <div className="text-center border border-[#262626] bg-[#141414] py-1.5 rounded-full">
              <span className="font-mono-label text-[10px] text-[#B5B5B5] tracking-widest">
                IN DEVELOPMENT
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
