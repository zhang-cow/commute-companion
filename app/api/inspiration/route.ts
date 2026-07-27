import { NextResponse } from 'next/server';

const sampleInspirations = [
  {
    id: 'i1',
    title: '“把忙碌变成温柔的习惯。”',
    content: '在通勤里为自己留一段呼吸时间，哪怕只是 5 分钟。',
    tags: ['情绪', '习惯']
  },
  {
    id: 'i2',
    title: '游戏创意闪回',
    content: '独立游戏不只是作品，更是和内心对话的方式。',
    tags: ['灵感', '创作']
  }
];

export async function GET() {
  return NextResponse.json({ inspirations: sampleInspirations });
}
