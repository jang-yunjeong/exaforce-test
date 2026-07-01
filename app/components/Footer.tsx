const LOGO_DARK = "https://www.figma.com/api/mcp/asset/7903decd-275f-44ec-8eb3-350c48546d8f";

const socialIcons = [
  { src: "https://www.figma.com/api/mcp/asset/af09fbc6-4ab9-4c69-9f06-e84b38840bfd", label: "Twitter/X" },
  { src: "https://www.figma.com/api/mcp/asset/ed0c4c89-f733-49b9-9acd-3b786cffe374", label: "LinkedIn" },
  { src: "https://www.figma.com/api/mcp/asset/92cd0341-bcc7-41e9-8a89-415b250374a7", label: "GitHub" },
  { src: "https://www.figma.com/api/mcp/asset/0a3db583-9f3d-49dc-a0d9-2a94f7564128", label: "YouTube" },
  { src: "https://www.figma.com/api/mcp/asset/9c1c3373-f9f2-4c9a-b6b2-6fe8acc6a037", label: "Podcast" },
];

const footerNav = [
  {
    title: "Platform",
    links: ["Overview", "Integrations", "Multi-Model AI", "Data Platform", "MDR", "Exabot Detect", "Exabot Triage", "Exabot Investigate", "Exabot Respond"],
  },
  {
    title: "Solutions",
    links: ["AI for SOC", "Upgrade Your SIEM", "Find an MDR Partner", "IaaS Attack Surface", "Identity Attack Surface", "Insider Attack Surface", "Email Attack Surface", "Endpoint Attack Surface", "SaaS Attack Surface"],
  },
  {
    title: "Resources",
    links: ["Blog", "Events and Webinars", "Resources", "Case Studies", "Product Tours", "SecOps Confidential Podcast", "Learning Center", "Documentation"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Newsroom", "Contact Us", "Trust", "Status"],
  },
];

export default function Footer() {
  return (
    <footer className="flex flex-col items-center w-full bg-[#0a0827] border-t border-black/8">
      <div className="max-w-[1440px] w-full border-x border-white/8 px-6 lg:px-[81px] py-20 flex flex-col gap-20">
        {/* Top row: logo + social */}
        <div className="flex items-center justify-between">
          <a href="/">
            <img src={LOGO_DARK} alt="Exaforce" className="h-7 w-auto brightness-0 invert" />
          </a>
          <div className="flex items-center gap-1">
            {socialIcons.map((icon, i) => (
              <a key={i} href="#" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <img src={icon.src} alt={icon.label} className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

        {/* Nav columns + Subscribe */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Subscribe */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-white/40 text-[16px] font-semibold">Subscribe for updates</p>
              <p className="text-white/64 text-[14px] leading-6">
                Get monthly updates on our products, company news, and the latest thinking on agentic SOC and modern security operations.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Enter work email*"
                className="w-full px-3 py-3 bg-white/8 border border-white/24 rounded text-white/60 text-[16px] placeholder:text-white/60 focus:outline-none focus:border-white/50"
              />
              <p className="text-white/70 text-[10px] leading-[12.5px]">
                By clicking "Subscribe" you agree to receive occasional email updates from Exaforce. You also agree that your personal data will be processed in accordance with our{" "}
                <a href="#" className="underline text-white">Privacy Policy</a>.
              </p>
              <button className="self-start px-7 py-3 border border-white text-white text-[16px] font-medium rounded-lg hover:bg-white/10 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Nav links */}
          {footerNav.map((col) => (
            <div key={col.title} className="flex flex-col gap-2">
              <p className="text-white/40 text-[16px] font-semibold mb-2">{col.title}</p>
              {col.links.map((link) => (
                <a key={link} href="#" className="text-white text-[16px] leading-7 hover:text-white/70 transition-colors">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1440px] w-full border-x border-t border-white/8 px-6 lg:px-[81px] py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 opacity-40">
          <div className="flex gap-3 flex-wrap">
            {["Privacy policy", "Terms of service", "Terms of use", "Request data removal"].map((link) => (
              <a key={link} href="#" className="text-[14px] text-white hover:underline">{link}</a>
            ))}
          </div>
          <p className="text-[14px] text-white">© 2026 Exaforce Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
