import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createClaudeReply } from '@/lib/anthropic';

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

export async function POST(request: Request) {
  const body = await request.json();
  const transcript = typeof body.transcript === 'string' ? body.transcript : '';
  const clientMessages = Array.isArray(body.messages) ? body.messages : [];

  if (!transcript) {
    return NextResponse.json({ error: 'Missing transcript.' }, { status: 400 });
  }

  const user = await ensureDefaultUser();
  const conversation = clientMessages
    .filter((item: any) => item && typeof item.text === 'string')
    .map((item: any) => ({ role: item.role === 'assistant' ? 'assistant' : 'user', text: item.text }));

  let assistantText: string;
  try {
    assistantText = await createClaudeReply([
      { role: 'system', text: '当前上下文是通勤语音聊天，用户期待温暖、专业且逻辑清晰的陪伴回复。' },
      ...conversation,
      { role: 'user', text: transcript }
    ]);
  } catch (error) {
    // 没有配置 API key，或调用失败时的温柔兜底，保证应用可用。
    console.warn('Claude reply failed, using fallback:', error);
    assistantText =
      '我在这里陪着你。（提示：配置 ANTHROPIC_API_KEY 后，我就能生成真正的智能回复了。）你刚才说的我都收到了，慢慢来，通勤路上也要好好照顾自己。';
  }

  await prisma.chatLog.create({
    data: {
      userId: user.id,
      role: 'assistant',
      content: assistantText,
      transcript,
      metadata: JSON.stringify({
        source: 'voice-chat',
        clientMessages: conversation
      })
    }
  });

  const emotionTags = [
    { label: '平静', intensity: 68, category: '情绪' },
    { label: '疲惫', intensity: 44, category: '情绪' }
  ];

  const inspirations = [
    {
      title: '通勤中的小确幸',
      content: '你在通勤时说的“想把忙碌变成温柔的习惯”非常值得保存。',
      tags: ['灵感', '习惯']
    }
  ];

  return NextResponse.json({
    assistantText,
    emotionTags,
    inspirations,
    summary: '今天的通勤对话中，你在情绪上略显疲惫，但依然保有希望和温柔的自我对话。'
  });
}
