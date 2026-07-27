'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: 'init-1',
    role: 'assistant',
    text: '早安，我是你的通勤陪伴者。按住说话，我们一起把今天的心情整理成一段温柔的动力。'
  }
];

export function VoiceChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [status, setStatus] = useState('轻触并按住开始说话');
  const [recording, setRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const typedWindow = window as any;
    const SpeechRecognition = typedWindow.SpeechRecognition || typedWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onresult = async (event: SpeechRecognitionEvent) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? '')
        .join('')
        .trim();

      if (!transcript) {
        setStatus('未识别到语音，请重试');
        setRecording(false);
        return;
      }

      setMessages((prev) => [...prev, { id: `user-${Date.now()}`, role: 'user', text: transcript }]);
      setStatus('识别完成，生成智能回复...');
      await sendTranscript(transcript);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setError(`语音识别错误：${event.error}`);
      setRecording(false);
      setStatus('语音识别出错，请重试');
    };

    recognition.onend = () => {
      setRecording(false);
      if (!loading) {
        setStatus('轻触并按住开始说话');
      }
    };

    recognitionRef.current = recognition;
    setSpeechSupported(true);
  }, [loading]);

  const speakText = (text: string) => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const sendTranscript = async (transcript: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ transcript, messages })
      });

      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error || 'AI 服务错误');
      }

      const assistantText = body.assistantText || '我听到了你的话，但暂时无法生成回复。';
      setMessages((prev) => [...prev, { id: `assistant-${Date.now()}`, role: 'assistant', text: assistantText }]);
      speakText(assistantText);
      setStatus('AI 已回复，继续按住说话即可。');
    } catch (err) {
      setError(err instanceof Error ? err.message : '网络请求失败');
      setStatus('服务暂不可用，请稍后再试');
    } finally {
      setLoading(false);
    }
  };

  const startRecording = () => {
    if (!speechSupported || !recognitionRef.current) {
      setError('当前浏览器不支持语音识别，请使用 Chrome 或 Safari');
      return;
    }

    setError(null);
    setStatus('正在录音中，松开结束录音');
    setRecording(true);
    recognitionRef.current.start();
  };

  const stopRecording = () => {
    setRecording(false);
    recognitionRef.current?.stop();
  };

  const assistantBubble = (message: ChatMessage) => (
    <div key={message.id} className="rounded-3xl bg-white p-4 text-slate-900 shadow-sm">
      <p className="text-xs uppercase tracking-[0.16em] text-pink-500">AI</p>
      <p className="mt-2 text-sm leading-6">{message.text}</p>
    </div>
  );

  const userBubble = (message: ChatMessage) => (
    <div key={message.id} className="rounded-3xl bg-pink-50 p-4 text-slate-900 shadow-sm">
      <p className="text-xs uppercase tracking-[0.16em] text-pink-500">你</p>
      <p className="mt-2 text-sm leading-6">{message.text}</p>
    </div>
  );

  return (
    <Card title="语音陪聊" description="按住说话，让 AI 做你的温暖通勤伙伴。">
      <div className="rounded-3xl bg-pink-50 p-4 text-slate-800 shadow-sm">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-pink-500">当前人格</p>
            <p className="text-base font-semibold text-slate-950">温暖治愈的陪伴咨询师</p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs text-pink-600 shadow-sm">AI 记忆启动</span>
        </div>
        <div className="space-y-3">
          {messages.map((item) => (item.role === 'assistant' ? assistantBubble(item) : userBubble(item)))}
        </div>
      </div>
      <div className="mt-5 rounded-3xl border border-pink-100 bg-white p-4 text-center shadow-sm">
        <p className="text-sm text-slate-500">{status}</p>
        <Button
          variant="primary"
          className={recording ? 'mt-4 w-full bg-fuchsia-500/95' : 'mt-4 w-full'}
          onPointerDown={startRecording}
          onPointerUp={stopRecording}
          disabled={loading}
        >
          {recording ? '正在录音 · 释放发送' : '按住说话'}
        </Button>
      </div>
      <div className="mt-4 rounded-3xl border border-pink-100 bg-pink-50 p-4 text-sm text-slate-700">
        {error ? <p className="text-rose-500">{error}</p> : null}
        <p className="font-semibold text-slate-950">功能提示</p>
        <ul className="mt-3 space-y-2 list-disc pl-5 text-slate-600">
          <li>AI 自动把语音转成文字并生成温柔语音回复。</li>
          <li>会话会记录情绪、闪回记忆和灵感片段。</li>
          <li>你可以随时说“记录为灵感”，AI 会自动存入灵感库。</li>
        </ul>
      </div>
    </Card>
  );
}
