'use client';

import { Card } from '@/components/ui/card';

export function SummaryPanel() {
  return (
    <Card title="复盘看板" description="从通勤对话中生成清晰的日常与周期洞察。">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-pink-200 bg-pink-50 p-4 shadow-sm">
          <p className="text-sm text-pink-600">今日清洗摘要</p>
          <p className="mt-3 text-sm leading-7 text-slate-700">AI 会提取情绪、目标和当前阻力，形成一段可读复盘。</p>
        </div>
        <div className="rounded-3xl border border-pink-200 bg-pink-50 p-4 shadow-sm">
          <p className="text-sm text-pink-600">本周状态洞察</p>
          <p className="mt-3 text-sm leading-7 text-slate-700">月度、周报会自动提取高频词与心情波动，打造情绪热力地图。</p>
        </div>
      </div>
      <div className="mt-4 rounded-3xl border border-pink-200 bg-white p-4 shadow-sm text-slate-700">
        <p className="font-semibold text-slate-950">社交文案生成</p>
        <p className="mt-3 text-sm leading-7">
          “今天的通勤像一场小型疗愈：我把匆忙拆成了三次深呼吸，而 AI 让我记住了一个想要守护的愿望。”
        </p>
      </div>
    </Card>
  );
}
