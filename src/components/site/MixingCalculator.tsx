import { useState } from "react";
import { Beaker } from "lucide-react";

export function MixingCalculator({ ratio = 20 }: { ratio?: number }) {
  const [petrol, setPetrol] = useState(5);
  const oilMl = Math.round((petrol * 1000) / ratio);

  return (
    <div className="rounded-2xl bg-navy-gradient text-white p-6 shadow-premium">
      <div className="flex items-center gap-2 mb-1">
        <Beaker className="h-4 w-4 text-orange" />
        <h4 className="font-semibold text-sm uppercase tracking-wider">Digital Mixing Assistant</h4>
        <span className="ml-auto text-[10px] rounded-full bg-orange-gradient px-2 py-0.5 font-bold">Ratio 1:{ratio}</span>
      </div>
      <p className="text-xs text-white/60 mb-5">
        Adjust the slider to match your fuel volume. We calculate the recommended oil quantity.
      </p>

      <div className="flex items-center justify-between text-xs mb-2">
        <span className="text-white/70">Petrol Volume</span>
        <span className="text-orange font-bold">{petrol} Litres</span>
      </div>
      <input
        type="range"
        min={1}
        max={20}
        value={petrol}
        onChange={(e) => setPetrol(Number(e.target.value))}
        className="w-full accent-orange"
      />

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl glass p-4">
          <div className="text-[10px] uppercase text-white/60 tracking-wider">Required Oil</div>
          <div className="font-display text-3xl font-bold text-white mt-1">{oilMl} <span className="text-base text-white/60">ml</span></div>
        </div>
        <div className="rounded-xl glass p-4">
          <div className="text-[10px] uppercase text-white/60 tracking-wider">Fuel Solution</div>
          <div className="font-display text-3xl font-bold text-orange mt-1">{(petrol + oilMl / 1000).toFixed(1)} <span className="text-base text-white/60">L</span></div>
        </div>
      </div>
    </div>
  );
}
