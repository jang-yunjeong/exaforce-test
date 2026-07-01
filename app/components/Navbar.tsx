"use client";
import { useState } from "react";

const LOGO = "https://www.figma.com/api/mcp/asset/7903decd-275f-44ec-8eb3-350c48546d8f";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = ["Platform", "MDR", "Solutions", "Resources", "Company"];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-black/8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[120px] h-[62px] flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="shrink-0">
          <img src={LOGO} alt="Exaforce" className="h-7 w-auto" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="flex items-center gap-1 px-3 py-1.5 text-[14px] font-medium text-[#717179] hover:text-[#18181b] rounded-xl transition-colors"
            >
              {link}
              {["Platform", "Solutions", "Resources", "Company"].includes(link) && (
                <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              )}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-1">
          <button className="p-2 text-[#717179] hover:text-[#18181b]">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </button>
          <a href="#" className="px-[17px] py-[7px] text-[14px] border border-[#18181b] rounded-lg text-[#18181b] hover:bg-gray-50 transition-colors">
            Log in
          </a>
          <a href="#" className="px-[17px] py-[7px] text-[14px] bg-[#18181b] text-white rounded-lg hover:bg-[#27272a] transition-colors">
            Request demo
          </a>
        </div>

        {/* Mobile menu button */}
        <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen ? <path d="M6 18L18 6M6 6l12 12"/> : <path d="M3 6h18M3 12h18M3 18h18"/>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden px-6 pb-4 flex flex-col gap-2 bg-white border-t border-black/8">
          {navLinks.map((link) => (
            <a key={link} href="#" className="py-2 text-[15px] text-[#18181b] font-medium">{link}</a>
          ))}
          <div className="flex gap-2 mt-2">
            <a href="#" className="flex-1 text-center px-4 py-2 text-[14px] border border-[#18181b] rounded-lg">Log in</a>
            <a href="#" className="flex-1 text-center px-4 py-2 text-[14px] bg-[#18181b] text-white rounded-lg">Request demo</a>
          </div>
        </div>
      )}
    </nav>
  );
}
