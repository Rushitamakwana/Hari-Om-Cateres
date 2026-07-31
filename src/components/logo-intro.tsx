import { useEffect, useState } from "react";
import logo from "@/assets/hariom-logo.png.asset.json";
import { HariomLogo } from "@/components/hariom-logo";

export function LogoIntro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("out"), 1800);
    const t2 = setTimeout(() => {
      setPhase("done");
      onDone();
    }, 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  if (phase === "done") return null;
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-amber-950/95 backdrop-blur-xl transition-opacity duration-700 ${
        phase === "out" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950 via-slate-950 to-amber-950" />
      <div className="relative flex flex-col items-center animate-fade-up p-8 text-center">
        <div className="relative flex flex-col items-center">
          <div className="absolute -inset-10 rounded-full bg-amber-500/20 blur-3xl animate-pulse" />

          {/* Logo container using HariomLogo and Image fallback */}
          {!imgError ? (
            <img
              src={logo.url}
              alt="Hariom Caterers"
              onError={() => setImgError(true)}
              className="relative h-36 sm:h-48 w-auto object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.6)]"
            />
          ) : (
            <div className="drop-shadow-[0_0_25px_rgba(255,255,255,0.9)]">
              <HariomLogo className="scale-125 md:scale-150 py-2" showTagline={true} />
            </div>
          )}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-400" />
          <span className="text-xs font-bold tracking-[0.4em] uppercase text-amber-300">
            100% Pure Veg Catering
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-400" />
        </div>
      </div>
    </div>
  );
}
