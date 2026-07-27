'use client';

interface BottomNavProps {
  value: string;
  onChange: (value: string) => void;
}

const items = [
  { id: 'voice', label: '语音', icon: '🎙️' },
  { id: 'routine', label: 'Routine', icon: '✅' },
  { id: 'inspiration', label: '灵感', icon: '💡' },
  { id: 'summary', label: '复盘', icon: '📝' },
  { id: 'settings', label: '设置', icon: '⚙️' }
];

export function BottomNav({ value, onChange }: BottomNavProps) {
  return (
    <nav className="sticky bottom-0 z-20 mx-auto flex w-full max-w-3xl items-center justify-between gap-2 rounded-[3rem] border border-pink-200/80 bg-white/90 px-3 py-3 shadow-[0_20px_50px_-30px_rgba(249,115,22,0.35)] backdrop-blur-xl sm:px-6">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          className={`flex flex-1 flex-col items-center justify-center rounded-full px-3 py-3 text-center text-xs font-semibold transition-all duration-200 ${
            value === item.id
              ? 'bg-pink-100 text-orange-600 shadow-[0_12px_26px_-18px_rgba(249,115,22,0.45)]'
              : 'text-slate-500 hover:bg-pink-50 hover:text-orange-500'
          }`}
        >
          <span className="text-lg">{item.icon}</span>
          <span className="mt-1 uppercase tracking-[0.18em]">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
