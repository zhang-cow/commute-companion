import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const DEFAULT_EMAIL = 'guest@commute.local';

async function ensureDefaultUser() {
  return prisma.user.upsert({
    where: { email: DEFAULT_EMAIL },
    update: {},
    create: {
      email: DEFAULT_EMAIL,
      name: '通勤朋友'
    }
  });
}

export async function GET(request: Request) {
  const user = await ensureDefaultUser();
  const summaries = await prisma.summary.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json({ summaries });
}

export async function POST(request: Request) {
  const user = await ensureDefaultUser();
  const body = await request.json();
  const { period, title, content, insights, keywords } = body;

  if (!period || !title || !content) {
    return NextResponse.json({ error: '参数不完整' }, { status: 400 });
  }

  const summary = await prisma.summary.create({
    data: {
      userId: user.id,
      period: period === 'WEEKLY' ? 'WEEKLY' : period === 'MONTHLY' ? 'MONTHLY' : 'DAILY',
      title,
      content,
      insights: Array.isArray(insights) ? insights.join(' | ') : typeof insights === 'string' ? insights : '',
      keywords: Array.isArray(keywords) ? keywords.join(', ') : typeof keywords === 'string' ? keywords : ''
    }
  });

  return NextResponse.json({ summary });
}
