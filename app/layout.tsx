import type { Metadata } from 'next';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';

export const metadata: Metadata = {
  title: 'CommuteCompanion (通勤随行)',
  description: '元气粉喜茶风通勤语音日记助手，支持习惯打卡、灵感收集与复盘分析。',
  icons: {
    icon: '/icons/icon-192.svg',
    apple: '/icons/icon-512.svg'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
