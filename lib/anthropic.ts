type ClaudeMessage = {
  role: 'system' | 'user' | 'assistant';
  text: string;
};

const SYSTEM_PROMPT =
  '你是 CommuteCompanion 的温暖陪伴者，语气治愈、专业但不刻板，逻辑清晰且松弛自然。' +
  '你需要读取用户的通勤语音输入，生成简洁温柔的回复，并且适当记录情绪、灵感与复盘洞察。' +
  '回复控制在三到五句话，避免说教，像一个懂你的朋友在你耳边轻声陪伴。';

// 把 system 类消息合并进 system prompt，其余转换成对话轮次（role + content）。
function buildParts(messages: ClaudeMessage[], memory?: string) {
  const systemExtras = messages
    .filter((message) => message.role === 'system')
    .map((message) => message.text)
    .join('\n');

  const system = [SYSTEM_PROMPT, memory ? `记忆：${memory}` : '', systemExtras]
    .filter(Boolean)
    .join('\n\n');

  const conversation = messages
    .filter((message) => message.role !== 'system')
    .map((message) => ({
      role: message.role === 'assistant' ? 'assistant' : 'user',
      content: message.text
    }));

  if (conversation.length === 0 || conversation[conversation.length - 1].role !== 'user') {
    conversation.push({ role: 'user', content: '（用户没有说话，请温柔地提示他可以随时开口。）' });
  }

  return { system, conversation };
}

// DeepSeek：OpenAI 兼容接口。
async function replyWithDeepSeek(apiKey: string, messages: ClaudeMessage[], memory?: string) {
  const { system, conversation } = buildParts(messages, memory);
  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      temperature: 0.68,
      max_tokens: 700,
      messages: [{ role: 'system', content: system }, ...conversation]
    })
  });

  if (!response.ok) {
    throw new Error(`DeepSeek API error: ${await response.text()}`);
  }

  const data = await response.json();
  return (data?.choices?.[0]?.message?.content ?? '').trim();
}

// Anthropic Claude：Messages API。
async function replyWithClaude(apiKey: string, messages: ClaudeMessage[], memory?: string) {
  const { system, conversation } = buildParts(messages, memory);
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5',
      max_tokens: 700,
      temperature: 0.68,
      system,
      messages: conversation
    })
  });

  if (!response.ok) {
    throw new Error(`Claude API error: ${await response.text()}`);
  }

  const data = await response.json();
  return Array.isArray(data?.content)
    ? data.content
        .filter((block: any) => block.type === 'text')
        .map((block: any) => block.text)
        .join('')
        .trim()
    : '';
}

// 有哪个 key 用哪个：优先 DeepSeek，其次 Claude。都没有则由调用方走兜底。
export async function createClaudeReply(messages: ClaudeMessage[], memory?: string) {
  const deepseekKey = process.env.DEEPSEEK_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;

  if (deepseekKey) {
    return replyWithDeepSeek(deepseekKey, messages, memory);
  }
  if (anthropicKey) {
    return replyWithClaude(anthropicKey, messages, memory);
  }

  throw new Error('No AI provider key configured (set DEEPSEEK_API_KEY or ANTHROPIC_API_KEY).');
}
