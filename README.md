# CommuteCompanion (通勤随行)

移动优先的全栈通勤陪伴应用，支持语音日记、心理陪聊、习惯打卡、灵感库与深度复盘。

## 技术栈

- Next.js 14 (App Router) + TypeScript + Tailwind
- Prisma ORM + PostgreSQL（云数据库）
- PWA（可安装到手机桌面）
- Claude（陪聊回复）+ OpenAI Whisper（语音转文字，可选）

## 本地运行

1. 安装依赖：`npm install`
2. 复制 `.env.example` 为 `.env`，填入云 Postgres 连接串（本地也可用一个免费的 Neon 库）。
3. 同步表结构：`npm run db:push`
4. 启动：`npm run dev`

## 部署到公网（手机可用）

GitHub 只存代码，真正运行应用的是 Vercel。完整链路：推代码到 GitHub → Vercel 导入仓库 → 拿到公网网址 → 手机浏览器打开、"添加到主屏幕"当 App 用。

1. 准备一个云 Postgres（Neon / Vercel Postgres / Supabase 都行）。
2. 把项目推送到 GitHub 仓库。
3. 在 Vercel 导入该仓库，配置环境变量：
   - `DATABASE_URL`（必填）
   - `DEEPSEEK_API_KEY` 或 `ANTHROPIC_API_KEY`（可选，配任一个即可让 AI 真正回复；都不配则用兜底文案）
   - `OPENAI_API_KEY`（可选，语音转文字）
4. Deploy。构建时会自动 `prisma db push` 建表。
5. 手机浏览器打开分配到的网址，即可安装使用。

## 目录结构

- `app/`：页面与 API 路由
- `components/`：UI 与业务组件
- `lib/`：Prisma、Claude、OpenAI 封装
- `prisma/`：数据库模型

## 说明

- 语音识别使用浏览器原生 Web Speech API，需在 Chrome / Safari 中使用。
- 数据库使用云 Postgres；请勿再用本地 SQLite，Vercel 无服务器环境无法持久化本地文件。
