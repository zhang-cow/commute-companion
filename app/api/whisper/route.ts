import { NextResponse } from 'next/server';
import { transcribeWhisper } from '@/lib/openai';

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get('file');

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: 'Missing audio file.' }, { status: 400 });
  }

  try {
    const transcript = await transcribeWhisper(file);
    return NextResponse.json({ transcript });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Transcription failed.' }, { status: 500 });
  }
}
