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

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 50);
}

export async function GET() {
  const user = await ensureDefaultUser();
  const routines = await prisma.routine.findMany({
    where: { userId: user.id },
    orderBy: { priority: 'desc' }
  });
  return NextResponse.json({ routines });
}

export async function POST(request: Request) {
  const user = await ensureDefaultUser();
  const body = await request.json();

  if (body.action === 'toggle' && typeof body.id === 'string') {
    const routine = await prisma.routine.findUnique({ where: { id: body.id } });
    if (!routine) {
      return NextResponse.json({ error: 'Routine not found.' }, { status: 404 });
    }
    const updated = await prisma.routine.update({
      where: { id: body.id },
      data: { completed: !routine.completed }
    });
    return NextResponse.json({ routine: updated });
  }

  if (typeof body.title !== 'string' || !body.title.trim()) {
    return NextResponse.json({ error: 'Missing title.' }, { status: 400 });
  }

  const created = await prisma.routine.create({
    data: {
      userId: user.id,
      title: body.title,
      description: body.description ?? '',
      type: body.type === 'FLEXIBLE' ? 'FLEXIBLE' : 'DAILY',
      source: body.source === 'AI_ADDED' ? 'AI_ADDED' : 'STATIC',
      resourceLink: body.resourceLink ?? '',
      priority: body.priority ?? 0,
      slug: `${slugify(body.title)}-${Date.now()}`
    }
  });

  return NextResponse.json({ routine: created });
}
