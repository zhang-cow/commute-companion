import { cn } from '@/lib/utils';

interface TabsProps {
  items: Array<{ id: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}

export function Tabs({ items, value, onChange }: TabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          className={cn(
            'whitespace-nowrap rounded-full px-4 py-2 text-sm transition-all duration-200',
            value === item.id
              ? 'bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.1)]'
              : 'bg-white/5 text-slate-300 hover:bg-white/10'
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
