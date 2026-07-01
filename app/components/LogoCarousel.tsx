"use client";

const logos = [
  { src: "https://www.figma.com/api/mcp/asset/cb2b43f6-7ab2-4ec4-9ed4-630aa0924df3", name: "LottieFiles", caseStudy: true },
  { src: "https://www.figma.com/api/mcp/asset/3f52a1d0-5990-46ef-8e34-19c3f0d43991", name: "Invisible", caseStudy: true },
  { src: "https://www.figma.com/api/mcp/asset/a4464e4f-2095-456e-acb6-cc1f3b077079", name: "NTT" },
  { src: "https://www.figma.com/api/mcp/asset/bc6bf154-b080-4a9b-882c-04b1c5447889", name: "Grupo Salinas" },
  { src: "https://www.figma.com/api/mcp/asset/f8ad45ca-4132-4e13-ae9d-388b6ccdf561", name: "Lumilens", caseStudy: true },
  { src: "https://www.figma.com/api/mcp/asset/6a21188a-c966-4689-a61b-7abe5be49d1f", name: "Fuze", caseStudy: true },
  { src: "https://www.figma.com/api/mcp/asset/a4d56b91-27b4-4bd5-a1bc-669b937cf153", name: "Accton", caseStudy: true },
  { src: "https://www.figma.com/api/mcp/asset/2e31ebb1-c690-4189-961c-952ada80e855", name: "Automation Anywhere" },
  { src: "https://www.figma.com/api/mcp/asset/b529987e-9ac3-4c90-89f3-c6e46c53c2f7", name: "Commonwealth Fusion" },
  { src: "https://www.figma.com/api/mcp/asset/fd839f63-b796-4181-b5fa-858c298e125b", name: "Replit" },
  { src: "https://www.figma.com/api/mcp/asset/2fa8871d-0a48-4985-a0de-549af237ac3c", name: "Forcepoint", caseStudy: true },
  { src: "https://www.figma.com/api/mcp/asset/b44e2e02-bd43-4715-a0ae-790229d8b0ee", name: "Function Health" },
  { src: "https://www.figma.com/api/mcp/asset/6b9efb6a-3d76-4154-b2ec-0dfc950d25a6", name: "Guardant Health" },
];

export default function LogoCarousel() {
  const doubled = [...logos, ...logos];

  return (
    <section className="flex flex-col items-center w-full bg-white">
      <div className="max-w-[1440px] w-full border-x border-black/8 py-20">
        <p className="text-center text-[18px] font-semibold text-[#18181b] mb-10 px-6">
          Trusted by SOCs from next-gen startups to global enterprises
        </p>
        <div className="overflow-hidden w-full">
          <div className="flex gap-15 animate-scroll" style={{ width: "max-content" }}>
            {doubled.map((logo, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 shrink-0">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-[70px] w-[140px] object-contain grayscale hover:grayscale-0 transition-all"
                />
                {logo.caseStudy && (
                  <span className="text-[11px] font-semibold text-[#7c6cff] tracking-[0.96px] uppercase">CASE STUDY</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
