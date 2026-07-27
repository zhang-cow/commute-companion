'use client';

import { useMemo, useState } from 'react';
import { VoiceChat } from '@/components/VoiceChat';
import { RoutinePanel } from '@/components/RoutinePanel';
import { InspirationPanel } from '@/components/InspirationPanel';
import { SummaryPanel } from '@/components/SummaryPanel';
import { BottomNav } from '@/components/BottomNav';
import { SettingsPanel } from '@/components/SettingsPanel';

const tabs = [
  { id: 'voice', label: '语音陪聊' },
  { id: 'routine', label: '打卡Routine' },
  { id: 'inspiration', label: '灵感库' },
  { id: 'summary', label: '复盘看板' },
  { id: 'settings', label: '设置' }
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('voice');

  const content = useMemo(() => {
    switch (activeTab) {
      case 'voice':
        return <VoiceChat />;
      case 'routine':
        return <RoutinePanel />;
      case 'inspiration':
        return <InspirationPanel />;
      case 'summary':
        return <SummaryPanel />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return null;
    }
  }, [activeTab]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,182,193,0.24),_transparent_30%),radial-gradient(circle_at_85%_15%,_rgba(255,209,220,0.18),_transparent_20%),#fff1f5] px-4 pb-24 pt-6 text-slate-900 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <section className="rounded-[2.5rem] border border-pink-200/80 bg-white shadow-[0_24px_80px_-45px_rgba(236,72,153,0.26)] backdrop-blur-xl">
          <div className="space-y-5 rounded-[2.5rem] bg-gradient-to-b from-pink-50 to-white px-5 py-6 shadow-inner shadow-pink-100/60">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-pink-500">通勤随行</p>
                <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-950">元气通勤日记 ✨</h1>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                  喜茶灵感风的通勤 App，语音日记、打卡、灵感收集与复盘分析，像打开一册元气手账。
                </p>
              </div>
              <div className="rounded-[2rem] bg-pink-100/90 px-4 py-3 text-right text-sm text-pink-700 shadow-[0_15px_40px_-25px_rgba(236,72,153,0.4)]">
                <span className="block font-semibold">PWA 可安装</span>
                <span className="mt-1 block text-[11px] text-pink-500">手机桌面 + 桌面窗口都能用</span>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full border px-4 py-4 text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'border-orange-300 bg-orange-50 text-orange-600 shadow-[0_15px_35px_-24px_rgba(249,115,22,0.55)]'
                      : 'border-pink-200 bg-white text-slate-700 hover:border-pink-300 hover:bg-pink-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {content}
      </div>
      <div className="fixed bottom-4 left-0 right-0 px-4 sm:px-6">
        <BottomNav value={activeTab} onChange={setActiveTab} />
      </div>
    </main>
  );
}
