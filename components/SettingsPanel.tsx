'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function SettingsPanel() {
  return (
    <Card title="设置" description="快速修改功能开关与更新说明，便于后续迭代维护。">
      <div className="space-y-4">
        <div className="rounded-3xl border border-pink-200 bg-pink-50 p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-950">更新日志设置</p>
          <p className="mt-2 text-sm text-slate-600">你可以在这里记录每次版本更新内容，例如新增语音提醒或灵感备忘。</p>
        </div>
        <div className="rounded-3xl border border-pink-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-950">功能开关</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>• 语音陪聊: 开 / 关</li>
            <li>• 日常打卡 Routine: 开 / 关</li>
            <li>• 灵感库自动保存: 开 / 关</li>
            <li>• 复盘生成与社交文案: 开 / 关</li>
          </ul>
        </div>
        <Button variant="secondary" className="w-full">
          保存设置
        </Button>
      </div>
    </Card>
  );
}
