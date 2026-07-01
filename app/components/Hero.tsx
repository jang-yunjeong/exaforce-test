import Image from "next/image";

const VIDEO_THUMB = "https://www.figma.com/api/mcp/asset/ee9441a4-b007-4c1b-821d-639832c3e116";
const PLAY_ICON = "https://www.figma.com/api/mcp/asset/e902d5af-dd1b-4c6c-9376-0dd5f867fcab";
const GARTNER = "https://www.figma.com/api/mcp/asset/1e02dc72-cd8e-4982-aa6e-dcd106e95037";
const G2 = "https://www.figma.com/api/mcp/asset/ded5d8ae-1e03-414c-bd65-7efbd2fe486b";
const STAR = "https://www.figma.com/api/mcp/asset/fe7524e0-7e6d-41fe-ac46-12601e98f8d6";
const ARROW = "https://www.figma.com/api/mcp/asset/9b1c3bb0-527b-4a46-b419-150b7988908b";

const avatars = [
  "https://www.figma.com/api/mcp/asset/d7f81349-4416-4da3-8844-b7a352f002fb",
  "https://www.figma.com/api/mcp/asset/542a727f-7cd2-4130-854b-74a223580d69",
  "https://www.figma.com/api/mcp/asset/52c5d749-7d2f-4ded-b9b1-dc06fc68335b",
];

const tabs = ["Visibility", "Triage", "Detect", "Investigate & Hunt", "Respond"];

export default function Hero() {
  return (
    <section className="flex flex-col items-center w-full">
      {/* Hero Text */}
      <div className="max-w-[1440px] w-full border-x border-black/8 px-6 lg:px-[81px] py-10 flex flex-col items-center gap-10">
        {/* Announcement badge */}
        <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-3xl text-white text-[16px] font-medium" style={{ background: "linear-gradient(27.78deg, #4338ca 7.7%, #2563eb 50%, #818cf8 92.3%)" }}>
          Exaforce announces $125M Series B
          <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>

        {/* Main headline */}
        <div className="max-w-[980px] flex flex-col items-center gap-6 text-center">
          <p className="text-[20px] font-semibold text-[#a1a1a9]">Agentic SOC and MDR</p>
          <div>
            <h1 className="text-[40px] lg:text-[64px] font-bold text-[#18181b] leading-[1.1] tracking-tight">
              AI gave attackers machine scale.
            </h1>
            <h1 className="text-[40px] lg:text-[64px] font-bold text-[#18181b] leading-[1.1] tracking-tight">
              Now you have the advantage.
            </h1>
          </div>
          <p className="text-[16px] text-[#18181b] leading-7 max-w-[700px]">
            Built on a unified data layer and real-time knowledge graph, Exaforce gives security teams and our agents the speed, context, and reasoning to detect, triage, investigate, and respond to AI-era threats.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <a href="#" className="flex items-center justify-between gap-3 px-[17px] py-[11px] bg-[#18181b] text-white rounded-lg text-[16px] font-medium hover:bg-[#27272a] transition-colors w-full sm:w-[262px]">
              Request Demo
              <img src={ARROW} alt="" className="w-6 h-6" />
            </a>
            <a href="#" className="flex items-center justify-between gap-3 px-[17px] py-[9px] bg-[#18181b] text-white rounded-lg text-[16px] font-medium hover:bg-[#27272a] transition-colors w-full sm:w-[262px]">
              Contact MDR Experts
              <div className="flex">
                {avatars.map((src, i) => (
                  <img key={i} src={src} alt="" className="w-7 h-7 rounded-full border-2 border-[#18181b]" style={{ marginLeft: i > 0 ? '-8px' : 0 }} />
                ))}
              </div>
            </a>
          </div>
        </div>

        {/* Review badges */}
        <div className="max-w-[1140px] w-full flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            {[{ logo: GARTNER, score: "5.0/5" }, { logo: G2, score: "4.8/5" }].map((badge, i) => (
              <div key={i} className="flex-1 flex items-center justify-center gap-4 px-6 py-[17px] border border-black/8 rounded-lg">
                <img src={badge.logo} alt="" className="h-6 w-[75px] object-contain" />
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, j) => (
                      <img key={j} src={STAR} alt="★" className="w-6 h-6" />
                    ))}
                  </div>
                  <span className="text-[14px] font-medium text-[#18181b]">{badge.score}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Video */}
          <div className="relative rounded-lg overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
            <img src={VIDEO_THUMB} alt="Product video" className="w-full h-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
              <button className="flex items-center gap-2.5 px-7 py-3.5 bg-[rgba(24,24,27,0.85)] rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:bg-[#18181b] transition-colors">
                <img src={PLAY_ICON} alt="" className="w-[18px] h-[18px]" />
                <span className="text-white text-[16px] font-semibold">Play intro</span>
              </button>
            </div>
          </div>

          {/* Progress tabs */}
          <div className="flex gap-1.5">
            {tabs.map((tab, i) => (
              <div key={i} className="flex-1 flex flex-col gap-2">
                <div className="h-2 bg-[#d1d5db] rounded-sm overflow-hidden">
                  <div className="h-full bg-[#4f46e5] rounded-sm w-0" />
                </div>
                <p className="text-[12px] lg:text-[14px] font-medium text-[#6b7280]">{tab}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
