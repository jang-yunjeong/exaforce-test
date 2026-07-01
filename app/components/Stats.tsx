const stats = [
  { value: ">$600K", label: "average savings versus traditional SOC stacks" },
  { value: "90%", label: "reduction in false positives" },
  { value: "95%", label: "reduction in mean time to investigate" },
  { value: "<30", label: "minutes average time from alert to response" },
];

export default function Stats() {
  return (
    <section className="flex flex-col items-center w-full bg-[#eef2ff]">
      <div className="max-w-[1440px] w-full border-x border-black/8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-black/8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-4 px-10 py-16 border-b lg:border-b-0 border-black/8">
              <p className="text-[40px] lg:text-[48px] font-light text-[#4f46e5] leading-none tracking-tight">
                {stat.value}
              </p>
              <p className="text-[16px] text-[#18181b] text-center leading-6 max-w-[280px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
