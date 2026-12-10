"use client";

import type { ReactNode } from "react";

import { GrainDissolve } from "@/components/ui/grain-dissolve";

const settings = {
  picture: "Portrait",
  mode: "Mono",
  density: 1,
  force: 1
};

/* The demo's Google Fonts. In a Next.js app, use next/font/google instead. */
if (typeof document !== "undefined" && !document.getElementById("grain-dissolve-fonts")) {
  const style = document.createElement("style");
  style.id = "grain-dissolve-fonts";
  style.textContent = "@import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..800&display=swap'); .rh-host-grotesk { font-family: 'Host Grotesk', sans-serif; }";
  document.head.appendChild(style);
}

const sans = { className: "rh-host-grotesk", style: { fontFamily: "'Host Grotesk', sans-serif" } };

/** A gentle entrance: rises and fades in, a beat after `delay` seconds. */
function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={className} style={{ animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both` }}>
      <style>{`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}</style>
      {children}
    </div>
  );
}

// focus keeps the subject in the middle: the portrait's face sits high in its frame.
const pictures: Record<string, { src: string; alt: string; focus: [number, number] }> = {
  Portrait: { src: "https://cdn.21st.dev/assets/mirror/7f/7fd34e327c7b0b94276c5af95852a76769c5563dadacee812c8b15a3b194ebff.webp", alt: "A portrait of a young woman lit softly against black", focus: [0.45, 0.4] },
  Chrome: { src: "https://cdn.21st.dev/assets/mirror/7f/7f4928eee8092a0e66dcb5480f8b5d34e85b76fb7da6d163998e0bd8831e5e74.webp", alt: "Ribbons of polished chrome twisting against black", focus: [0.5, 0.5] },
};

function DemoContent(props: Partial<typeof settings> = {}) {
  const v = { ...settings, ...props };
  const pic = pictures[String(v.picture)] ?? pictures.Portrait;
  return (
    <main className={`${sans.className} relative h-svh w-full overflow-hidden bg-[#070707] text-white`}>
      <GrainDissolve src={pic.src} alt={pic.alt} mode={v.mode === "Photo" ? "photo" : "mono"} density={Number(v.density)} force={Number(v.force)} focus={pic.focus} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 px-[5vw] pb-[5svh]">
        <Rise delay={0.6}>
          <h1 className="text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.04em]">
            Made of
            <br />
            <span className="text-white/60">Dust.</span>
          </h1>
        </Rise>
        <Rise delay={0.7}>
          <p className="max-w-[26ch] text-[15px] leading-[22px] text-white/70">Move through the picture to blow the grains away. Click to send a shockwave.</p>
        </Rise>
      </div>
    </main>
  );
}

/** The demo in its own colours, filling the frame. */
export default function Demo(props: Partial<typeof settings> = {}) {
  return (
    <div className="min-h-svh w-full" style={{ background: "#070707" }}>
      <DemoContent {...props} />
    </div>
  );
}
