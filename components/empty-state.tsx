export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 select-none">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
        style={{ backgroundColor: "#F2F4F6" }}
      >
        <svg width="26" height="26" fill="none" viewBox="0 0 26 26">
          <rect x="3" y="3" width="20" height="20" rx="4" stroke="#B0B8C1" strokeWidth="1.8" />
          <path d="M8.5 13h9M8.5 9h9M8.5 17h5.5" stroke="#B0B8C1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <p className="text-sm font-semibold" style={{ color: "#191F28" }}>할 일이 없어요</p>
      <p className="text-xs mt-1.5" style={{ color: "#8B95A1" }}>위에서 새 할 일을 추가해보세요</p>
    </div>
  );
}
