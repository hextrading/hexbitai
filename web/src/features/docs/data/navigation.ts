/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import type {
  ApiEndpointPageId,
  ClientGuidePageId,
  DocCodeLanguage,
  DocNavItem,
  DocNavSection,
  DocPageId,
  UserGuidePageId,
} from '../types'

const DEFAULT_DOC_PAGE: DocPageId = 'quick-start'

export const DOC_CODE_LANGUAGES: Array<{
  id: DocCodeLanguage
  label: string
  highlight: string
  filenameExt: string
}> = [
  { id: 'curl', label: 'cURL', highlight: 'bash', filenameExt: 'sh' },
  {
    id: 'javascript',
    label: 'JavaScript',
    highlight: 'javascript',
    filenameExt: 'mjs',
  },
  { id: 'python', label: 'Python', highlight: 'python', filenameExt: 'py' },
  { id: 'go', label: 'Go', highlight: 'go', filenameExt: 'go' },
  { id: 'rust', label: 'Rust', highlight: 'rust', filenameExt: 'rs' },
  { id: 'java', label: 'Java', highlight: 'java', filenameExt: 'java' },
  { id: 'csharp', label: 'C#', highlight: 'csharp', filenameExt: 'cs' },
]

export const DOC_NAV_SECTIONS: DocNavSection[] = [
  {
    id: 'user-guide',
    titleKey: 'User Guide',
    description: {
      en: 'Account setup, sign-in security, and everyday console features.',
      zhCN: '账号注册登录、安全保护与控制台常用功能说明。',
      zhTW: '帳號註冊登入、安全保護與控制台常用功能說明。',
    },
    items: [
      {
        id: 'quick-start',
        section: 'user-guide',
        titleKey: 'Quick Start',
        summary: {
          en: 'Get from sign-up to your first AI model call in minutes.',
          zhCN: '几分钟内完成账号注册、创建令牌并发起首次模型调用。',
          zhTW: '幾分鐘內完成帳號註冊、建立權杖並發起首次模型呼叫。',
        },
        keywords: ['start', 'overview', 'guide', 'begin', '快速开始', '入门'],
      },
      {
        id: 'account-auth',
        section: 'user-guide',
        titleKey: 'Sign Up & Sign In',
        summary: {
          en: 'Registration, OAuth login, Passkeys, 2FA, and account security.',
          zhCN: '账号注册、第三方登录、Passkey、两步验证与密码找回指南。',
          zhTW: '帳號註冊、第三方登入、Passkey、兩步驟驗證與密碼找回指南。',
        },
        keywords: [
          'login',
          'register',
          'sign in',
          'sign up',
          'oauth',
          'passkey',
          '2fa',
          'totp',
          'password',
          '登录',
          '注册',
          '安全',
        ],
      },
      {
        id: 'console-guide',
        section: 'user-guide',
        titleKey: 'Console Guide',
        summary: {
          en: 'Dashboard, API Keys, Playground, Usage Logs, Wallet, and Model Square.',
          zhCN: '仪表盘、API 密钥、操练场、使用日志、钱包充值与模型广场。',
          zhTW: '儀表板、API 金鑰、操練場、使用日誌、錢包儲值與模型廣場。',
        },
        keywords: [
          'console',
          'dashboard',
          'api key',
          'token',
          'playground',
          'wallet',
          'logs',
          'pricing',
          '控制台',
          '令牌',
          '日志',
          '钱包',
          '充值',
        ],
      },
    ],
  },
  {
    id: 'clients',
    titleKey: 'Client Integration',
    description: {
      en: 'Step-by-step setup guides for popular AI coding tools and clients.',
      zhCN: '主流 AI 编程客户端的配置步骤与日常使用指南。',
      zhTW: '主流 AI 程式設計用戶端的設定步驟與日常使用指南。',
    },
    items: [
      {
        id: 'client-claude-code',
        section: 'clients',
        titleKey: 'Claude Code',
        summary: {
          en: 'Configure Claude Code CLI and Desktop App with your API key.',
          zhCN: '配置 Claude Code CLI 命令行与桌面端应用接入本平台。',
          zhTW: '設定 Claude Code CLI 命令列與桌面端應用接入本平台。',
        },
        keywords: [
          'claude code',
          'cli',
          'desktop',
          'anthropic',
          'settings.json',
          'ANTHROPIC_BASE_URL',
        ],
      },
      {
        id: 'client-codex',
        section: 'clients',
        titleKey: 'Codex',
        summary: {
          en: 'Configure Codex CLI and Desktop App via config.toml and auth.json.',
          zhCN: '通过 config.toml 与 auth.json 配置 Codex CLI 与桌面端应用。',
          zhTW: '透過 config.toml 與 auth.json 設定 Codex CLI 與桌面端應用。',
        },
        keywords: [
          'codex',
          'openai',
          'cli',
          'desktop',
          'config.toml',
          'auth.json',
          'responses',
        ],
      },
      {
        id: 'client-opencode',
        section: 'clients',
        titleKey: 'OpenCode',
        summary: {
          en: 'Connect OpenCode with OpenAI-compatible or Anthropic providers.',
          zhCN: '在 OpenCode 中配置自定义 Provider 与模型列表。',
          zhTW: '在 OpenCode 中設定自訂 Provider 與模型清單。',
        },
        keywords: [
          'opencode',
          'opencode.json',
          'provider',
          'openai-compatible',
          'cli',
        ],
      },
      {
        id: 'client-cc-switch',
        section: 'clients',
        titleKey: 'CC Switch',
        summary: {
          en: 'One-click provider switching and MCP/prompt management for Claude Code, Codex, and Gemini CLI.',
          zhCN: '通过 CC Switch 一键导入并切换 Claude Code、Codex 与 Gemini CLI 配置。',
          zhTW: '透過 CC Switch 一鍵匯入並切換 Claude Code、Codex 與 Gemini CLI 設定。',
        },
        keywords: [
          'cc switch',
          'ccswitch',
          'claude',
          'codex',
          'gemini',
          'mcp',
          'one-click',
          '一键导入',
        ],
      },
      {
        id: 'client-cherry-studio',
        section: 'clients',
        titleKey: 'Cherry Studio',
        summary: {
          en: 'Configure Cherry Studio desktop client with OpenAI, Anthropic, or Gemini protocols and Knowledge Base models.',
          zhCN: '在 Cherry Studio 桌面客户端配置自定义供应商、同步模型列表及知识库模型。',
          zhTW: '在 Cherry Studio 桌面用戶端設定自訂供應商、同步模型清單及知識庫模型。',
        },
        keywords: [
          'cherry studio',
          'cherrystudio',
          'desktop',
          'chat',
          'knowledge base',
          'openai',
          '桌面客户端',
        ],
      },
    ],
  },
  {
    id: 'api',
    titleKey: 'API Integration',
    description: {
      en: 'Unified AI Model API protocols with multi-language code examples and response samples.',
      zhCN: 'AI 模型接口规范、多语言调用示例与返回样本。',
      zhTW: 'AI 模型介面規範、多語言呼叫範例與回傳樣本。',
    },
    items: [
      {
        id: 'api-overview',
        section: 'api',
        titleKey: 'API Overview & Auth',
        summary: {
          en: 'Base URLs, authentication headers, supported protocols, and error codes.',
          zhCN: '基础地址、鉴权请求头、支持协议总览与常见错误码说明。',
          zhTW: '基礎位址、驗證請求標頭、支援協定總覽與常見錯誤碼說明。',
        },
        keywords: [
          'api',
          'auth',
          'bearer',
          'base url',
          'errors',
          '鉴权',
          '概览',
          '错误码',
        ],
      },
      {
        id: 'api-chat',
        section: 'api',
        titleKey: 'Chat Completions',
        method: 'POST',
        summary: {
          en: 'OpenAI-compatible chat completions with streaming and tool calling.',
          zhCN: 'OpenAI 兼容对话补全接口，支持流式输出与工具调用。',
          zhTW: 'OpenAI 相容對話補全介面，支援串流輸出與工具呼叫。',
        },
        keywords: [
          'chat',
          'completions',
          'openai',
          'gpt',
          'deepseek',
          'stream',
          '/v1/chat/completions',
          '对话',
        ],
      },
      {
        id: 'api-responses',
        section: 'api',
        titleKey: 'OpenAI Responses',
        method: 'POST',
        summary: {
          en: 'Unified OpenAI Responses API for reasoning, tools, and multi-turn state.',
          zhCN: 'OpenAI Responses 协议接口，支持推理与工具调用。',
          zhTW: 'OpenAI Responses 協定介面，支援推理與工具呼叫。',
        },
        keywords: [
          'responses',
          'openai',
          'reasoning',
          'codex',
          '/v1/responses',
          '响应',
        ],
      },
      {
        id: 'api-claude',
        section: 'api',
        titleKey: 'Claude Messages',
        method: 'POST',
        summary: {
          en: 'Native Anthropic Messages protocol for Claude models.',
          zhCN: 'Anthropic 原生 Messages 协议接口，适配 Claude 系列模型。',
          zhTW: 'Anthropic 原生 Messages 協定介面，適配 Claude 系列模型。',
        },
        keywords: [
          'claude',
          'anthropic',
          'messages',
          '/v1/messages',
          'x-api-key',
        ],
      },
      {
        id: 'api-gemini',
        section: 'api',
        titleKey: 'Gemini Native',
        method: 'POST',
        summary: {
          en: 'Native Google Gemini generateContent endpoint.',
          zhCN: 'Google Gemini 原生 generateContent 接口。',
          zhTW: 'Google Gemini 原生 generateContent 介面。',
        },
        keywords: [
          'gemini',
          'google',
          'generateContent',
          '/v1beta/models',
          'x-goog-api-key',
        ],
      },
      {
        id: 'api-embeddings',
        section: 'api',
        titleKey: 'Embeddings',
        method: 'POST',
        summary: {
          en: 'Convert text into vector embeddings for search and RAG.',
          zhCN: '将文本转换为向量表示，适用于语义检索与 RAG。',
          zhTW: '將文字轉換為向量表示，適用於語意檢索與 RAG。',
        },
        keywords: ['embeddings', 'vector', 'rag', '/v1/embeddings', '向量'],
      },
      {
        id: 'api-images',
        section: 'api',
        titleKey: 'Images',
        method: 'POST',
        summary: {
          en: 'Generate and edit images from natural language prompts.',
          zhCN: '根据文本提示词生成或编辑图像。',
          zhTW: '根據文字提示詞生成或編輯圖像。',
        },
        keywords: [
          'image',
          'dall-e',
          'generations',
          '/v1/images',
          '图像',
          '画图',
        ],
      },
      {
        id: 'api-audio',
        section: 'api',
        titleKey: 'Audio',
        method: 'POST',
        summary: {
          en: 'Text-to-speech synthesis and audio transcription.',
          zhCN: '语音合成（TTS）与语音转文字（STT）接口。',
          zhTW: '語音合成（TTS）與語音轉文字（STT）介面。',
        },
        keywords: [
          'audio',
          'speech',
          'tts',
          'whisper',
          'transcriptions',
          '/v1/audio',
          '语音',
        ],
      },
      {
        id: 'api-rerank',
        section: 'api',
        titleKey: 'Rerank',
        method: 'POST',
        summary: {
          en: 'Score and reorder candidate documents by query relevance.',
          zhCN: '按查询相关性对候选文档进行打分和重排序。',
          zhTW: '按查詢相關性對候選文件進行打分與重排序。',
        },
        keywords: ['rerank', 'cohere', 'jina', 'rag', '/v1/rerank', '重排'],
      },
      {
        id: 'api-video',
        section: 'api',
        titleKey: 'Video Generation',
        method: 'POST',
        summary: {
          en: 'Submit asynchronous video generation tasks and poll results.',
          zhCN: '提交异步视频生成任务并轮询查询生成结果。',
          zhTW: '提交非同步影片生成任務並輪詢查詢生成結果。',
        },
        keywords: [
          'video',
          'generations',
          'task',
          '/v1/video/generations',
          '视频',
        ],
      },
      {
        id: 'api-models',
        section: 'api',
        titleKey: 'List Models',
        method: 'GET',
        summary: {
          en: 'List models accessible to your API key.',
          zhCN: '查询当前 API 密钥可调用的可用模型列表。',
          zhTW: '查詢目前 API 金鑰可呼叫的可用模型清單。',
        },
        keywords: ['models', 'list', '/v1/models', '模型列表'],
      },
      {
        id: 'api-realtime',
        section: 'api',
        titleKey: 'Realtime',
        method: 'WSS',
        summary: {
          en: 'Low-latency bidirectional WebSocket conversation endpoint.',
          zhCN: '低延迟双向 WebSocket 实时对话接口。',
          zhTW: '低延遲雙向 WebSocket 即時對話介面。',
        },
        keywords: [
          'realtime',
          'websocket',
          'wss',
          'voice',
          '/v1/realtime',
          '实时',
        ],
      },
    ],
  },
]

export const ALL_DOC_NAV_ITEMS: DocNavItem[] = DOC_NAV_SECTIONS.flatMap(
  (section) => section.items
)

const VALID_DOC_PAGE_IDS = new Set<string>(
  ALL_DOC_NAV_ITEMS.map((item) => item.id)
)

const VALID_CODE_LANGUAGES = new Set<string>(
  DOC_CODE_LANGUAGES.map((item) => item.id)
)

export function resolveDocPageId(raw?: string): DocPageId {
  if (raw && VALID_DOC_PAGE_IDS.has(raw)) {
    return raw as DocPageId
  }
  return DEFAULT_DOC_PAGE
}

export function resolveDocCodeLanguage(raw?: string): DocCodeLanguage {
  if (raw && VALID_CODE_LANGUAGES.has(raw)) {
    return raw as DocCodeLanguage
  }
  return 'curl'
}

export function isUserGuidePageId(id: DocPageId): id is UserGuidePageId {
  return id === 'quick-start' || id === 'account-auth' || id === 'console-guide'
}

export function isClientGuidePageId(id: DocPageId): id is ClientGuidePageId {
  return (
    id === 'client-claude-code' ||
    id === 'client-codex' ||
    id === 'client-opencode' ||
    id === 'client-cc-switch' ||
    id === 'client-cherry-studio'
  )
}

export function isApiEndpointPageId(id: DocPageId): id is ApiEndpointPageId {
  return (
    id !== 'api-overview' && !isUserGuidePageId(id) && !isClientGuidePageId(id)
  )
}

export function getDocPagination(currentId: DocPageId): {
  previous: DocNavItem | null
  next: DocNavItem | null
} {
  const index = ALL_DOC_NAV_ITEMS.findIndex((item) => item.id === currentId)
  if (index === -1) {
    return { previous: null, next: null }
  }
  return {
    previous: index > 0 ? (ALL_DOC_NAV_ITEMS.at(index - 1) ?? null) : null,
    next:
      index < ALL_DOC_NAV_ITEMS.length - 1
        ? (ALL_DOC_NAV_ITEMS.at(index + 1) ?? null)
        : null,
  }
}
