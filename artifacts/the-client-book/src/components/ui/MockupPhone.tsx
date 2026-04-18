function TileIcon({ name }: { name: string }) {
  const s = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#C2A3A3",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "user")
    return (
      <svg {...s}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    );
  if (name === "file")
    return (
      <svg {...s}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    );
  if (name === "heart")
    return (
      <svg {...s}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  if (name === "clipboard")
    return (
      <svg {...s}>
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" />
      </svg>
    );
  if (name === "image")
    return (
      <svg {...s}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    );
  if (name === "clock")
    return (
      <svg {...s}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  return null;
}

const tiles = [
  { icon: "user",      label: "Personal Info",       sub: "" },
  { icon: "file",      label: "Consultation Form",    sub: "" },
  { icon: "heart",     label: "Relationship Notes",   sub: "GIFTS & MILESTONES" },
  { icon: "clipboard", label: "Treatment History",    sub: "SESSION NOTES" },
  { icon: "image",     label: "Photos",               sub: "BEFORE & AFTERS" },
  { icon: "clock",     label: "AM/PM Routine",        sub: "DAILY REGIMEN" },
];

export function MockupPhone() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px] bg-[#F7F6F4] rounded-[40px] border-[8px] border-gray-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden">
      {/* Notch */}
      <div className="absolute top-0 inset-x-0 flex justify-center z-20">
        <div className="w-32 h-5 bg-gray-100 rounded-b-3xl" />
      </div>

      <div className="w-full bg-[#F7F6F4] flex flex-col text-[#4A4A4A]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-5 pt-7 pb-1">
          <span className="text-[10px] font-semibold">9:41</span>
          <div className="flex items-center gap-1.5">
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
              <rect x="0" y="4" width="2" height="5" rx="0.5" fill="#4A4A4A" />
              <rect x="3" y="3" width="2" height="6" rx="0.5" fill="#4A4A4A" />
              <rect x="6" y="1" width="2" height="8" rx="0.5" fill="#4A4A4A" />
              <rect x="9" y="0" width="2" height="9" rx="0.5" fill="#4A4A4A" opacity="0.3" />
            </svg>
            <svg width="12" height="9" viewBox="0 0 14 10" fill="#4A4A4A">
              <path d="M7 1.5C9.5 1.5 11.7 2.6 13.2 4.4L14 3.5C12.3 1.3 9.8 0 7 0C4.2 0 1.7 1.3 0 3.5L0.8 4.4C2.3 2.6 4.5 1.5 7 1.5Z" />
              <path d="M7 4.5C8.7 4.5 10.2 5.2 11.3 6.3L12.1 5.4C10.8 4.1 9 3.3 7 3.3C5 3.3 3.2 4.1 1.9 5.4L2.7 6.3C3.8 5.2 5.3 4.5 7 4.5Z" />
              <circle cx="7" cy="8.5" r="1.5" />
            </svg>
            <svg width="22" height="9" viewBox="0 0 25 12" fill="none">
              <rect x="0" y="1" width="21" height="10" rx="2" stroke="#4A4A4A" strokeWidth="1.2" />
              <rect x="1.5" y="2.5" width="15" height="7" rx="1.2" fill="#4A4A4A" />
              <path d="M22 4.5V7.5C23.1 7.1 23.1 4.9 22 4.5Z" fill="#4A4A4A" opacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Nav row */}
        <div className="flex items-center justify-between px-5 py-1.5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C2A3A3" strokeWidth="2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <span className="text-[10px] font-semibold tracking-widest text-[#4A4A4A] uppercase">Client Profile</span>
          <span className="text-[10px] font-semibold text-[#C2A3A3]">Edit</span>
        </div>

        {/* Avatar + name */}
        <div className="flex flex-col items-center pt-4 pb-4">
          <div className="w-16 h-16 rounded-full bg-[#C2A3A3] flex items-center justify-center mb-2.5 shadow-sm">
            <span className="text-white font-semibold text-lg tracking-wide">SJ</span>
          </div>
          <p className="font-semibold text-[18px] text-[#4A4A4A] leading-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Sarah Johnson
          </p>
          <p className="text-[9px] tracking-widest text-[#C2A3A3] uppercase mt-1">Member Since 2021</p>
        </div>

        {/* Important Notes banner */}
        <div className="mx-4 mb-3 bg-[#C2A3A3] rounded-2xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white leading-none">Important Notes</p>
              <p className="text-[9px] text-white/80 mt-0.5">Allergies, alerts &amp; key info</p>
            </div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>

        {/* 2×3 tile grid */}
        <div className="grid grid-cols-2 gap-2.5 px-4 pb-6">
          {tiles.map(({ icon, label, sub }) => (
            <div key={label} className="bg-white rounded-2xl p-3.5 flex flex-col gap-2 shadow-sm">
              <TileIcon name={icon} />
              <div>
                <p className="text-[10px] font-semibold text-[#4A4A4A] leading-tight">{label}</p>
                {sub && (
                  <p className="text-[8px] text-[#C2A3A3] tracking-wider uppercase mt-0.5">{sub}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
