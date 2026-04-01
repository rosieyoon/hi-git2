"use client";

export type Filter = "all" | "today" | "upcoming" | "completed";

type Props = {
  active: Filter;
  onChange: (f: Filter) => void;
  counts: { all: number; today: number; upcoming: number; completed: number };
};

const items: { label: string; value: Filter; icon: React.ReactNode }[] = [
  {
    label: "전체",
    value: "all",
    icon: (
      <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
        <rect x="1.5" y="1.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="9.5" y="1.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="1.5" y="9.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "오늘",
    value: "today",
    icon: (
      <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
        <rect x="1.5" y="3" width="13" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1.5 6.5h13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8" cy="10" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "예정",
    value: "upcoming",
    icon: (
      <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 5v3.5l2.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "완료",
    value: "completed",
    icon: (
      <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 8l2.2 2.2 4-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Sidebar({ active, onChange, counts }: Props) {
  return (
    <aside className="w-52 shrink-0 flex flex-col pt-8 pr-2">
      {/* Logo */}
      <div className="px-4 mb-10">
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #3182F6 0%, #1B6EF3 100%)" }}
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
              <path d="M2.5 7h9M2.5 4h9M2.5 10h6" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[15px] font-bold text-[#191F28] tracking-tight">할 일</span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-1">
        {items.map(({ label, value, icon }) => {
          const isActive = active === value;
          return (
            <button
              key={value}
              onClick={() => onChange(value)}
              className="group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-150"
              style={{
                backgroundColor: isActive ? "#EBF3FF" : "transparent",
                color: isActive ? "#3182F6" : "#8B95A1",
              }}
              onMouseEnter={(e) => {
                if (!isActive) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#F8F9FA";
              }}
              onMouseLeave={(e) => {
                if (!isActive) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
              }}
            >
              <span style={{ color: isActive ? "#3182F6" : "#B0B8C1" }}>{icon}</span>
              <span className="flex-1 text-left">{label}</span>
              <span
                className="text-xs tabular-nums font-semibold px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: isActive ? "#D6E8FF" : "#F2F4F6",
                  color: isActive ? "#3182F6" : "#8B95A1",
                }}
              >
                {counts[value]}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
