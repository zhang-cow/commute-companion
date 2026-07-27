'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';

interface InspirationItem {
  id: string;
  title: string;
  content: string;
  tags?: string[];
}

export function InspirationPanel() {
  const [items, setItems] = useState<InspirationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInspirations() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/inspiration');
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || '获取灵感库失败');
        setItems(data.inspirations ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : '网络错误');
      } finally {
        setLoading(false);
      }
    }
    fetchInspirations();
  }, []);

  return (
    <Card title="灵感库" description="自动归集闪光想法与金句，随时回看。">
      {loading ? (
        <div className="rounded-3xl border border-pink-200 bg-pink-50 p-4 text-slate-700">加载中...</div>
      ) : error ? (
        <div className="rounded-3xl border border-pink-200 bg-rose-50 p-4 text-rose-600">{error}</div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-3xl border border-pink-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-slate-950">{item.title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.content}</p>
              {item.tags?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-pink-100 bg-pink-50 px-2 py-1 text-[11px] text-pink-600">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
