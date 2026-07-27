'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface RoutineItem {
  id: string;
  title: string;
  description: string;
  link: string;
  completed: boolean;
}

export function RoutinePanel() {
  const [routines, setRoutines] = useState<RoutineItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRoutines() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/routine');
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || '获取 Routine 失败');
        setRoutines(data.routines ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : '网络错误');
      } finally {
        setLoading(false);
      }
    }
    fetchRoutines();
  }, []);

  const toggleRoutine = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/routine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle', id })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '更新失败');
      setRoutines((prev) => prev.map((item) => (item.id === id ? { ...item, completed: data.routine.completed } : item)));
    } catch (err) {
      setError(err instanceof Error ? err.message : '网络错误');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="打卡 Routine" description="轻量化习惯卡片，直接跳转资源，减少执行阻力。">
      {loading ? (
        <div className="rounded-3xl border border-pink-200 bg-pink-50 p-4 text-slate-700">加载中...</div>
      ) : error ? (
        <div className="rounded-3xl border border-pink-200 bg-rose-50 p-4 text-rose-600">{error}</div>
      ) : routines.length === 0 ? (
        <div className="rounded-3xl border border-pink-200 bg-pink-50 p-4 text-slate-700">暂无 Routine，语音中说“帮我加一个打卡”即可。</div>
      ) : (
        <div className="space-y-3">
          {routines.map((item) => (
            <div key={item.id} className="rounded-3xl border border-pink-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                  <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs ${item.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-pink-50 text-pink-600'}`}>
                  {item.completed ? '已完成' : '未完成'}
                </span>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button variant="secondary" className="w-full sm:w-auto" onClick={() => toggleRoutine(item.id)}>
                  {item.completed ? '取消打卡' : '标记完成'}
                </Button>
                <a href={item.link} target="_blank" rel="noreferrer" className="text-sm text-pink-600 underline-offset-4 hover:text-pink-700">
                  直达资源
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
