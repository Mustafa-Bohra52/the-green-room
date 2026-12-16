import React from "react";

const PROOF_CLAIMS = [
  "Zero watering required",
  "Never wilts or sheds",
  "Tested for Udaipur 48°C sun",
  "Turnkey fit-outs for hotels & estates",
  "10-Year UV stability guarantee",
  "Weighted stone & spun brass vessels",
  "Pollen-free & hypoallergenic",
  "Custom canopy articulation",
];

export const ProofStrip: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Key guarantees"
      className="relative w-full overflow-hidden bg-[#1F3327] py-4 text-[#EFEAE0] border-y border-[#A9803E]/20"
    >
      <div className="flex w-max animate-marquee space-x-8 text-sm font-medium tracking-wide">
        {/* First track */}
        <div className="flex shrink-0 items-center space-x-8">
          {PROOF_CLAIMS.map((claim, idx) => (
            <div key={`track1-${idx}`} className="flex items-center space-x-6">
              <span className="text-[#EFEAE0]">{claim}</span>
              <span className="text-[#A9803E]" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </div>

        {/* Second track for seamless infinite scroll */}
        <div className="flex shrink-0 items-center space-x-8" aria-hidden="true">
          {PROOF_CLAIMS.map((claim, idx) => (
            <div key={`track2-${idx}`} className="flex items-center space-x-6">
              <span className="text-[#EFEAE0]">{claim}</span>
              <span className="text-[#A9803E]">✦</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};
