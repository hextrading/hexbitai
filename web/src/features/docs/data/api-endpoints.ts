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
  ApiEndpointSpec,
  LocalizedText,
} from '../types'

export type ApiProtocolRow = {
  id: string
  protocol: LocalizedText
  baseUrl: (baseUrl: string) => string
  authHeader: string
  extraHeader?: string
  targetPage: ApiEndpointPageId
}

export type ApiErrorCodeRow = {
  status: string
  meaning: LocalizedText
  resolution: LocalizedText
}

export const API_PROTOCOL_MATRIX: ApiProtocolRow[] = [
  {
    id: 'openai',
    protocol: {
      en: 'OpenAI Compatible (Chat / Responses / Embeddings / Images / Audio / Rerank / Video / Models)',
      zhCN: 'OpenAI 兼容协议（对话 / Responses / 向量 / 图像 / 语音 / 重排 / 视频 / 模型列表）',
      zhTW: 'OpenAI 相容協定（對話 / Responses / 向量 / 圖像 / 語音 / 重排 / 影片 / 模型清單）',
    },
    baseUrl: (baseUrl) => `${baseUrl}/v1`,
    authHeader: 'Authorization: Bearer sk-your-api-key',
    targetPage: 'api-chat',
  },
  {
    id: 'anthropic',
    protocol: {
      en: 'Anthropic Claude Messages',
      zhCN: 'Anthropic Claude 原生协议',
      zhTW: 'Anthropic Claude 原生協定',
    },
    baseUrl: (baseUrl) => baseUrl,
    authHeader: 'x-api-key: sk-your-api-key',
    extraHeader: 'anthropic-version: 2023-06-01',
    targetPage: 'api-claude',
  },
  {
    id: 'gemini',
    protocol: {
      en: 'Google Gemini Native',
      zhCN: 'Google Gemini 原生协议',
      zhTW: 'Google Gemini 原生協定',
    },
    baseUrl: (baseUrl) => `${baseUrl}/v1beta`,
    authHeader: 'x-goog-api-key: sk-your-api-key',
    targetPage: 'api-gemini',
  },
]

export const API_ERROR_CODES: ApiErrorCodeRow[] = [
  {
    status: '400 Bad Request',
    meaning: {
      en: 'Malformed JSON body, missing required fields, or unsupported model parameter.',
      zhCN: '请求体 JSON 格式错误、缺少必填参数，或传入了当前模型不支持的参数。',
      zhTW: '請求體 JSON 格式錯誤、缺少必填參數，或傳入了目前模型不支援的參數。',
    },
    resolution: {
      en: 'Check the request schema and verify the model supports all parameters you passed.',
      zhCN: '对照对应接口参数表检查请求字段与类型，确认所选模型支持对应参数。',
      zhTW: '對照對應介面參數表檢查請求欄位與型別，確認所選模型支援對應參數。',
    },
  },
  {
    status: '401 Unauthorized',
    meaning: {
      en: 'API key is missing, invalid, disabled, or expired.',
      zhCN: '未携带 API 密钥，或密钥无效、已禁用、已过期。',
      zhTW: '未攜帶 API 金鑰，或金鑰無效、已停用、已到期。',
    },
    resolution: {
      en: 'Verify your sk-... key and header format in Console → API Keys.',
      zhCN: '前往“控制台 → API 密钥”确认密钥状态，并检查鉴权请求头格式是否正确。',
      zhTW: '前往「控制台 → API 金鑰」確認金鑰狀態，並檢查驗證請求標頭格式是否正確。',
    },
  },
  {
    status: '403 Forbidden',
    meaning: {
      en: 'Insufficient quota, model not allowed for this key/group, or IP blocked by allowlist.',
      zhCN: '账户或令牌额度不足、当前密钥/分组无权调用该模型，或请求 IP 不在白名单内。',
      zhTW: '帳戶或權杖額度不足、目前金鑰／分組無權呼叫該模型，或請求 IP 不在白名單內。',
    },
    resolution: {
      en: 'Check balance in Wallet and verify key model/IP/group settings.',
      zhCN: '前往“钱包”核对余额，并在“API 密钥”中检查令牌额度、模型限制与 IP 白名单。',
      zhTW: '前往「錢包」核對餘額，並在「API 金鑰」中檢查權杖額度、模型限制與 IP 白名單。',
    },
  },
  {
    status: '404 Not Found',
    meaning: {
      en: 'Wrong endpoint path (for example double /v1/v1) or unavailable model ID.',
      zhCN: '请求路径错误（如重复拼接 /v1/v1）或目标模型名称不存在。',
      zhTW: '請求路徑錯誤（如重複拼接 /v1/v1）或目標模型名稱不存在。',
    },
    resolution: {
      en: 'Confirm the exact path and copy model IDs from Model Square or GET /v1/models.',
      zhCN: '核对完整请求路径，并从“模型广场”或 GET /v1/models 获取准确模型 ID。',
      zhTW: '核對完整請求路徑，並從「模型廣場」或 GET /v1/models 取得準確模型 ID。',
    },
  },
  {
    status: '429 Too Many Requests',
    meaning: {
      en: 'Request rate limit exceeded or upstream capacity temporarily saturated.',
      zhCN: '触发频率限制或上游通道瞬时并发已满。',
      zhTW: '觸發頻率限制或上游通道瞬時併發已滿。',
    },
    resolution: {
      en: 'Implement exponential backoff retries and avoid sudden burst spikes.',
      zhCN: '建议在客户端增加指数退避重试机制，并平滑控制并发请求速率。',
      zhTW: '建議在用戶端增加指數退避重試機制，並平滑控制併發請求速率。',
    },
  },
  {
    status: '500 / 503',
    meaning: {
      en: 'Temporary upstream provider error or service unavailable.',
      zhCN: '上游模型服务暂时异常或不可用。',
      zhTW: '上游模型服務暫時異常或不可用。',
    },
    resolution: {
      en: 'Retry after a short delay or switch to an alternative model.',
      zhCN: '稍后重试，或切换至其他同级别可用模型。',
      zhTW: '稍後重試，或切換至其他同等級可用模型。',
    },
  },
]

export const API_ERROR_SAMPLE_JSON = `{
  "error": {
    "message": "Invalid API key provided.",
    "type": "invalid_request_error",
    "param": "",
    "code": "invalid_api_key"
  }
}`

export const API_ENDPOINTS: Record<ApiEndpointPageId, ApiEndpointSpec> = {
  'api-chat': {
    id: 'api-chat',
    titleKey: 'Chat Completions',
    protocol: {
      en: 'OpenAI Chat Completions',
      zhCN: 'OpenAI 对话补全协议',
      zhTW: 'OpenAI 對話補全協定',
    },
    method: 'POST',
    path: '/v1/chat/completions',
    description: {
      en: 'Generate single-turn or multi-turn conversational completions. Compatible with OpenAI, DeepSeek, Claude, Gemini, and other chat models via one unified payload.',
      zhCN: '最常用的通用对话补全接口，支持单轮/多轮对话、流式输出（SSE）、结构化输出以及 Function Calling 工具调用，可统一调用 OpenAI、DeepSeek、Claude、Gemini 等主流对话模型。',
      zhTW: '最常用的通用對話補全介面，支援單輪／多輪對話、串流輸出（SSE）、結構化輸出以及 Function Calling 工具呼叫，可統一呼叫 OpenAI、DeepSeek、Claude、Gemini 等主流對話模型。',
    },
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Your API key created in Console → API Keys.',
          zhCN: '在“控制台 → API 密钥”中创建的令牌。',
          zhTW: '在「控制台 → API 金鑰」中建立的權杖。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON request payload media type.',
          zhCN: '固定为 JSON 请求格式。',
          zhTW: '固定為 JSON 請求格式。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'Model ID to invoke (e.g., gpt-4o-mini, deepseek-chat, claude-sonnet-4-6).',
          zhCN: '目标模型 ID（如 gpt-4o-mini、deepseek-chat、claude-sonnet-4-6）。',
          zhTW: '目標模型 ID（如 gpt-4o-mini、deepseek-chat、claude-sonnet-4-6）。',
        },
      },
      {
        name: 'messages',
        type: 'array',
        required: true,
        description: {
          en: 'List of conversation messages with role (system, user, assistant, tool) and content.',
          zhCN: '对话消息数组，每条包含 role（system / user / assistant / tool）与 content。',
          zhTW: '對話訊息陣列，每條包含 role（system / user / assistant / tool）與 content。',
        },
      },
      {
        name: 'stream',
        type: 'boolean',
        required: false,
        defaultValue: 'false',
        description: {
          en: 'When true, partial tokens are streamed as Server-Sent Events (SSE) ending with data: [DONE].',
          zhCN: '设为 true 时以 SSE 流式返回增量内容，结束时发送 data: [DONE]。',
          zhTW: '設為 true 時以 SSE 串流回傳增量內容，結束時傳送 data: [DONE]。',
        },
      },
      {
        name: 'temperature',
        type: 'number',
        required: false,
        defaultValue: '1',
        description: {
          en: 'Sampling temperature between 0 and 2. Lower values make outputs more deterministic.',
          zhCN: '采样温度（0 ~ 2），数值越低输出越确定，数值越高越具创造性。',
          zhTW: '採樣溫度（0 ~ 2），數值越低輸出越確定，數值越高越具創造性。',
        },
      },
      {
        name: 'max_tokens',
        type: 'integer',
        required: false,
        description: {
          en: 'Maximum number of tokens to generate in the completion (or use max_completion_tokens for reasoning models).',
          zhCN: '本次生成允许的最大输出 Token 数（推理模型建议使用 max_completion_tokens）。',
          zhTW: '本次生成允許的最大輸出 Token 數（推理模型建議使用 max_completion_tokens）。',
        },
      },
      {
        name: 'tools',
        type: 'array',
        required: false,
        description: {
          en: 'Optional list of callable tool/function definitions the model may invoke.',
          zhCN: '可供模型调用的工具/函数定义列表。',
          zhTW: '可供模型呼叫的工具／函式定義清單。',
        },
      },
      {
        name: 'stream_options',
        type: 'object',
        required: false,
        description: {
          en: 'Pass {"include_usage": true} with stream=true to receive token usage in the final chunk.',
          zhCN: '流式请求时传入 {"include_usage": true} 可在最后一个分片返回 Token 统计。',
          zhTW: '串流請求時傳入 {"include_usage": true} 可在最後一個分片回傳 Token 統計。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'chat-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "id": "chatcmpl-9xK2mQp7Lz8vN1rW",
  "object": "chat.completion",
  "created": 1767225600,
  "model": "gpt-4o-mini",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "An API gateway routes, authenticates, and monitors requests across multiple backend services through a single unified endpoint."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 28,
    "completion_tokens": 21,
    "total_tokens": 49
  }
}`,
      },
      {
        id: 'chat-sse',
        label: {
          en: 'Streaming (SSE)',
          zhCN: '流式返回（SSE）',
          zhTW: '串流回傳（SSE）',
        },
        language: 'plaintext',
        code: `data: {"id":"chatcmpl-9xK2mQp7","object":"chat.completion.chunk","created":1767225600,"model":"gpt-4o-mini","choices":[{"index":0,"delta":{"role":"assistant","content":"An API gateway "},"finish_reason":null}]}

data: {"id":"chatcmpl-9xK2mQp7","object":"chat.completion.chunk","created":1767225600,"model":"gpt-4o-mini","choices":[{"index":0,"delta":{"content":"unifies model access."},"finish_reason":null}]}

data: {"id":"chatcmpl-9xK2mQp7","object":"chat.completion.chunk","created":1767225600,"model":"gpt-4o-mini","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}

data: [DONE]`,
      },
    ],
  },

  'api-responses': {
    id: 'api-responses',
    titleKey: 'OpenAI Responses',
    protocol: {
      en: 'OpenAI Responses API',
      zhCN: 'OpenAI Responses 协议',
      zhTW: 'OpenAI Responses 協定',
    },
    method: 'POST',
    path: '/v1/responses',
    description: {
      en: 'Next-generation OpenAI Responses endpoint supporting structured inputs, reasoning controls, built-in tools, and stateful multi-turn sessions. Also required by Codex CLI/Desktop.',
      zhCN: '新一代 OpenAI Responses 接口，支持灵活的 input 输入、推理深度控制、工具调用与多轮上下文衔接，也是 Codex CLI / 桌面端使用的核心协议。',
      zhTW: '新一代 OpenAI Responses 介面，支援靈活的 input 輸入、推理深度控制、工具呼叫與多輪上下文銜接，也是 Codex CLI／桌面端使用的核心協定。',
    },
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key from Console → API Keys.',
          zhCN: '使用 Bearer 方式携带你的 API 密钥。',
          zhTW: '使用 Bearer 方式攜帶你的 API 金鑰。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON request body.',
          zhCN: 'JSON 请求格式。',
          zhTW: 'JSON 請求格式。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'Model ID that supports the Responses endpoint (e.g., gpt-5.4, o4-mini).',
          zhCN: '支持 Responses 协议的模型 ID（如 gpt-5.4、o4-mini）。',
          zhTW: '支援 Responses 協定的模型 ID（如 gpt-5.4、o4-mini）。',
        },
      },
      {
        name: 'input',
        type: 'string | array',
        required: true,
        description: {
          en: 'Prompt text or an array of structured input items (messages, images, tool outputs).',
          zhCN: '文本提示词，或包含消息、图片、工具结果的结构化输入数组。',
          zhTW: '文字提示詞，或包含訊息、圖片、工具結果的結構化輸入陣列。',
        },
      },
      {
        name: 'instructions',
        type: 'string',
        required: false,
        description: {
          en: 'System-level instruction guiding model behavior.',
          zhCN: '系统级指令，用于约束模型角色与输出风格。',
          zhTW: '系統級指令，用於約束模型角色與輸出風格。',
        },
      },
      {
        name: 'max_output_tokens',
        type: 'integer',
        required: false,
        description: {
          en: 'Upper bound for generated output tokens (including reasoning tokens).',
          zhCN: '本次响应允许生成的最大输出 Token 数（含推理 Token）。',
          zhTW: '本次回應允許生成的最大輸出 Token 數（含推理 Token）。',
        },
      },
      {
        name: 'reasoning',
        type: 'object',
        required: false,
        description: {
          en: 'Optional reasoning configuration such as {"effort": "medium"} for reasoning-capable models.',
          zhCN: '推理模型可选配置，如 {"effort": "medium"}。',
          zhTW: '推理模型可選設定，如 {"effort": "medium"}。',
        },
      },
      {
        name: 'stream',
        type: 'boolean',
        required: false,
        defaultValue: 'false',
        description: {
          en: 'Enable SSE event streaming for incremental response deltas.',
          zhCN: '设为 true 时以 SSE 事件流推送增量输出。',
          zhTW: '設為 true 時以 SSE 事件流推送增量輸出。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'responses-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "id": "resp_01J9M8Q2K4X7N5P3W",
  "object": "response",
  "created_at": 1767225600,
  "status": "completed",
  "model": "gpt-5.4",
  "output": [
    {
      "id": "msg_01J9M8Q2K9V1",
      "type": "message",
      "status": "completed",
      "role": "assistant",
      "content": [
        {
          "type": "output_text",
          "text": "HTTP streaming sends data incrementally over an open connection so clients can render partial results immediately. This significantly reduces perceived latency compared to waiting for the full payload.",
          "annotations": []
        }
      ]
    }
  ],
  "usage": {
    "input_tokens": 22,
    "output_tokens": 34,
    "total_tokens": 56
  }
}`,
      },
    ],
  },

  'api-claude': {
    id: 'api-claude',
    titleKey: 'Claude Messages',
    protocol: {
      en: 'Anthropic Messages API',
      zhCN: 'Anthropic Messages 协议',
      zhTW: 'Anthropic Messages 協定',
    },
    method: 'POST',
    path: '/v1/messages',
    description: {
      en: 'Native Anthropic Messages endpoint compatible with official Anthropic SDKs and Claude Code, supporting extended thinking, system prompts, tool use, and prompt caching.',
      zhCN: '原生 Anthropic Messages 接口，直接兼容官方 Anthropic SDK 与 Claude Code，支持系统提示词、工具调用、扩展思考（Thinking）与流式响应。',
      zhTW: '原生 Anthropic Messages 介面，直接相容官方 Anthropic SDK 與 Claude Code，支援系統提示詞、工具呼叫、擴展思考（Thinking）與串流回應。',
    },
    callout: {
      tone: 'info',
      title: {
        en: 'SDK Base URL Note',
        zhCN: 'Anthropic SDK 基础地址提示',
        zhTW: 'Anthropic SDK 基礎位址提示',
      },
      body: {
        en: 'When using the official Anthropic SDK or Claude Code, pass the root site origin without /v1 as base_url, because the SDK automatically appends /v1/messages.',
        zhCN: '使用官方 Anthropic SDK 或 Claude Code 时，base_url 应填写站点根域名（不要附加 /v1），SDK 会自动拼接 /v1/messages。',
        zhTW: '使用官方 Anthropic SDK 或 Claude Code 時，base_url 應填寫站點根網域（不要附加 /v1），SDK 會自動拼接 /v1/messages。',
      },
    },
    headers: [
      {
        name: 'x-api-key',
        required: true,
        value: 'sk-your-api-key',
        description: {
          en: 'Your API key (Authorization: Bearer sk-... is also accepted by clients such as Claude Code).',
          zhCN: '你的 API 密钥（同时也兼容 Authorization: Bearer 鉴权方式）。',
          zhTW: '你的 API 金鑰（同時也相容 Authorization: Bearer 驗證方式）。',
        },
      },
      {
        name: 'anthropic-version',
        required: true,
        value: '2023-06-01',
        description: {
          en: 'Anthropic API protocol version header.',
          zhCN: 'Anthropic 协议版本号，固定填写 2023-06-01。',
          zhTW: 'Anthropic 協定版本號，固定填寫 2023-06-01。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON request body.',
          zhCN: 'JSON 请求格式。',
          zhTW: 'JSON 請求格式。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'Claude model ID (e.g., claude-sonnet-4-6, claude-opus-4-6, claude-haiku-4-5).',
          zhCN: 'Claude 模型 ID（如 claude-sonnet-4-6、claude-opus-4-6、claude-haiku-4-5）。',
          zhTW: 'Claude 模型 ID（如 claude-sonnet-4-6、claude-opus-4-6、claude-haiku-4-5）。',
        },
      },
      {
        name: 'max_tokens',
        type: 'integer',
        required: true,
        description: {
          en: 'Maximum tokens to generate (required by Anthropic Messages API).',
          zhCN: '最大生成 Token 数（Anthropic 协议必填字段）。',
          zhTW: '最大生成 Token 數（Anthropic 協定必填欄位）。',
        },
      },
      {
        name: 'messages',
        type: 'array',
        required: true,
        description: {
          en: 'Alternating user and assistant turns.',
          zhCN: '由 user 与 assistant 组成的对话消息列表。',
          zhTW: '由 user 與 assistant 組成的對話訊息清單。',
        },
      },
      {
        name: 'system',
        type: 'string | array',
        required: false,
        description: {
          en: 'Top-level system prompt (separate from messages).',
          zhCN: '顶层系统提示词（独立于 messages 数组）。',
          zhTW: '頂層系統提示詞（獨立於 messages 陣列）。',
        },
      },
      {
        name: 'stream',
        type: 'boolean',
        required: false,
        defaultValue: 'false',
        description: {
          en: 'Stream response events via Server-Sent Events.',
          zhCN: '设为 true 开启 SSE 流式事件输出。',
          zhTW: '設為 true 開啟 SSE 串流事件輸出。',
        },
      },
      {
        name: 'temperature',
        type: 'number',
        required: false,
        description: {
          en: 'Sampling randomness between 0.0 and 1.0.',
          zhCN: '采样随机度（0.0 ~ 1.0）。',
          zhTW: '採樣隨機度（0.0 ~ 1.0）。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'claude-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "id": "msg_01XFDUDYJgAACzvnptvVoYEL",
  "type": "message",
  "role": "assistant",
  "model": "claude-sonnet-4-6",
  "content": [
    {
      "type": "text",
      "text": "Clear names guide the eye,\\nSimple paths flow without noise,\\nFuture minds read peace."
    }
  ],
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "usage": {
    "input_tokens": 16,
    "output_tokens": 23
  }
}`,
      },
    ],
  },

  'api-gemini': {
    id: 'api-gemini',
    titleKey: 'Gemini Native',
    protocol: {
      en: 'Google Gemini API',
      zhCN: 'Google Gemini 原生协议',
      zhTW: 'Google Gemini 原生協定',
    },
    method: 'POST',
    path: '/v1beta/models/{model}:generateContent',
    description: {
      en: 'Call Google Gemini models using the native generateContent or streamGenerateContent payload structure.',
      zhCN: '以 Google Gemini 原生格式调用模型，支持多模态内容块、系统指令、生成配置及流式输出（:streamGenerateContent）。',
      zhTW: '以 Google Gemini 原生格式呼叫模型，支援多模態內容區塊、系統指令、生成設定及串流輸出（:streamGenerateContent）。',
    },
    secondaryEndpoints: [
      {
        method: 'POST',
        path: '/v1beta/models/{model}:streamGenerateContent?alt=sse',
        description: {
          en: 'Stream partial Gemini response chunks as SSE.',
          zhCN: '以 SSE 流式返回 Gemini 增量生成结果。',
          zhTW: '以 SSE 串流回傳 Gemini 增量生成結果。',
        },
      },
    ],
    headers: [
      {
        name: 'x-goog-api-key',
        required: true,
        value: 'sk-your-api-key',
        description: {
          en: 'Your API key (also accepted via query parameter ?key=sk-your-api-key).',
          zhCN: '你的 API 密钥（也可通过查询参数 ?key=sk-your-api-key 传入）。',
          zhTW: '你的 API 金鑰（也可透過查詢參數 ?key=sk-your-api-key 傳入）。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON request body.',
          zhCN: 'JSON 请求格式。',
          zhTW: 'JSON 請求格式。',
        },
      },
    ],
    parameters: [
      {
        name: 'contents',
        type: 'array',
        required: true,
        description: {
          en: 'Conversation turns, each containing role (user/model) and parts (text, inlineData, etc.).',
          zhCN: '对话内容列表，每项包含 role（user / model）与 parts 数组。',
          zhTW: '對話內容清單，每項包含 role（user / model）與 parts 陣列。',
        },
      },
      {
        name: 'systemInstruction',
        type: 'object',
        required: false,
        description: {
          en: 'Optional system prompt object: {"parts": [{"text": "..."}]}.',
          zhCN: '可选系统指令对象，格式为 {"parts": [{"text": "..."}]}。',
          zhTW: '可選系統指令物件，格式為 {"parts": [{"text": "..."}]}。',
        },
      },
      {
        name: 'generationConfig',
        type: 'object',
        required: false,
        description: {
          en: 'Controls temperature, topP, maxOutputTokens, and responseMimeType.',
          zhCN: '生成参数配置，如 temperature、topP、maxOutputTokens、responseMimeType。',
          zhTW: '生成參數設定，如 temperature、topP、maxOutputTokens、responseMimeType。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'gemini-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "candidates": [
    {
      "content": {
        "role": "model",
        "parts": [
          {
            "text": "1. Lead with a runnable quickstart example.\\n2. Document authentication and common error codes clearly.\\n3. Include realistic request and response samples for every endpoint."
          }
        ]
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "usageMetadata": {
    "promptTokenCount": 11,
    "candidatesTokenCount": 36,
    "totalTokenCount": 47
  }
}`,
      },
    ],
  },

  'api-embeddings': {
    id: 'api-embeddings',
    titleKey: 'Embeddings',
    protocol: {
      en: 'OpenAI Embeddings API',
      zhCN: 'OpenAI 向量嵌入协议',
      zhTW: 'OpenAI 向量嵌入協定',
    },
    method: 'POST',
    path: '/v1/embeddings',
    description: {
      en: 'Convert one or more text strings into numerical vector representations for semantic search, clustering, recommendations, and RAG retrieval.',
      zhCN: '将单条或批量文本编码为稠密浮点向量，常用于语义搜索、知识库检索（RAG）、文本聚类与相似度计算。',
      zhTW: '將單條或批次文字編碼為稠密浮點向量，常用於語意搜尋、知識庫檢索（RAG）、文字聚類與相似度計算。',
    },
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key.',
          zhCN: '使用 Bearer 方式携带 API 密钥。',
          zhTW: '使用 Bearer 方式攜帶 API 金鑰。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON request body.',
          zhCN: 'JSON 请求格式。',
          zhTW: 'JSON 請求格式。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'Embedding model ID (e.g., text-embedding-3-small, text-embedding-3-large, bge-m3).',
          zhCN: '向量模型 ID（如 text-embedding-3-small、text-embedding-3-large、bge-m3）。',
          zhTW: '向量模型 ID（如 text-embedding-3-small、text-embedding-3-large、bge-m3）。',
        },
      },
      {
        name: 'input',
        type: 'string | string[]',
        required: true,
        description: {
          en: 'Input text or array of texts to embed.',
          zhCN: '待向量化的文本字符串或字符串数组。',
          zhTW: '待向量化的文字字串或字串陣列。',
        },
      },
      {
        name: 'encoding_format',
        type: 'string',
        required: false,
        defaultValue: 'float',
        description: {
          en: 'Vector format: "float" or "base64".',
          zhCN: '向量返回格式，支持 float 或 base64。',
          zhTW: '向量回傳格式，支援 float 或 base64。',
        },
      },
      {
        name: 'dimensions',
        type: 'integer',
        required: false,
        description: {
          en: 'Optional output vector dimensionality (supported by models such as text-embedding-3-*).',
          zhCN: '可选的输出向量维度（如 text-embedding-3 系列支持自定义降维）。',
          zhTW: '可選的輸出向量維度（如 text-embedding-3 系列支援自訂降維）。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'embeddings-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "object": "list",
  "data": [
    {
      "object": "embedding",
      "index": 0,
      "embedding": [
        -0.012481689,
        0.031921387,
        -0.008544922,
        0.024108887
      ]
    }
  ],
  "model": "text-embedding-3-small",
  "usage": {
    "prompt_tokens": 7,
    "total_tokens": 7
  }
}`,
      },
    ],
  },

  'api-images': {
    id: 'api-images',
    titleKey: 'Images',
    protocol: {
      en: 'OpenAI Images API',
      zhCN: 'OpenAI 图像生成协议',
      zhTW: 'OpenAI 圖像生成協定',
    },
    method: 'POST',
    path: '/v1/images/generations',
    description: {
      en: 'Create images from text descriptions. Image editing with multipart uploads is also supported at POST /v1/images/edits.',
      zhCN: '根据自然语言提示词生成图像，返回图片 URL 或 Base64 编码数据；如需上传原图进行局部编辑，可使用 POST /v1/images/edits（multipart/form-data）。',
      zhTW: '根據自然語言提示詞生成圖像，回傳圖片 URL 或 Base64 編碼資料；如需上傳原圖進行局部編輯，可使用 POST /v1/images/edits（multipart/form-data）。',
    },
    secondaryEndpoints: [
      {
        method: 'POST',
        path: '/v1/images/edits',
        description: {
          en: 'Edit or remix an existing image using multipart/form-data (image, prompt, mask).',
          zhCN: '通过 multipart/form-data 上传原图与提示词进行图像编辑。',
          zhTW: '透過 multipart/form-data 上傳原圖與提示詞進行圖像編輯。',
        },
      },
    ],
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key.',
          zhCN: '使用 Bearer 方式携带 API 密钥。',
          zhTW: '使用 Bearer 方式攜帶 API 金鑰。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON body for generations; multipart/form-data for edits.',
          zhCN: '文生图使用 application/json；图生图编辑使用 multipart/form-data。',
          zhTW: '文生圖使用 application/json；圖生圖編輯使用 multipart/form-data。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'Image model ID (e.g., gpt-image-1, dall-e-3, flux-pro).',
          zhCN: '图像模型 ID（如 gpt-image-1、dall-e-3、flux-pro 等）。',
          zhTW: '圖像模型 ID（如 gpt-image-1、dall-e-3、flux-pro 等）。',
        },
      },
      {
        name: 'prompt',
        type: 'string',
        required: true,
        description: {
          en: 'Detailed text description of the desired image.',
          zhCN: '描述目标画面内容的提示词。',
          zhTW: '描述目標畫面內容的提示詞。',
        },
      },
      {
        name: 'n',
        type: 'integer',
        required: false,
        defaultValue: '1',
        description: {
          en: 'Number of images to generate.',
          zhCN: '单次生成的图片数量。',
          zhTW: '單次生成的圖片數量。',
        },
      },
      {
        name: 'size',
        type: 'string',
        required: false,
        defaultValue: '1024x1024',
        description: {
          en: 'Output resolution such as 1024x1024, 1536x1024, or 1024x1536 (varies by model).',
          zhCN: '输出分辨率，如 1024x1024、1536x1024 等（视具体模型支持范围而定）。',
          zhTW: '輸出解析度，如 1024x1024、1536x1024 等（視具體模型支援範圍而定）。',
        },
      },
      {
        name: 'quality',
        type: 'string',
        required: false,
        description: {
          en: 'Quality tier such as standard, hd, medium, or high (model-dependent).',
          zhCN: '生成质量档位（如 standard、hd、medium、high，依模型而定）。',
          zhTW: '生成品質檔位（如 standard、hd、medium、high，依模型而定）。',
        },
      },
      {
        name: 'response_format',
        type: 'string',
        required: false,
        description: {
          en: 'Either "url" or "b64_json" when supported by the model.',
          zhCN: '返回格式，支持 url 或 b64_json（依模型能力支持）。',
          zhTW: '回傳格式，支援 url 或 b64_json（依模型能力支援）。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'images-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "created": 1767225600,
  "data": [
    {
      "url": "https://cdn.example.com/generated/img_01j9m8q2.png",
      "revised_prompt": "A minimalist architectural courtyard bathed in warm golden-hour sunlight..."
    }
  ]
}`,
      },
    ],
  },

  'api-audio': {
    id: 'api-audio',
    titleKey: 'Audio',
    protocol: {
      en: 'OpenAI Audio API',
      zhCN: 'OpenAI 语音接口协议',
      zhTW: 'OpenAI 語音介面協定',
    },
    method: 'POST',
    path: '/v1/audio/speech',
    description: {
      en: 'Synthesize natural speech from text via /v1/audio/speech (returns binary audio) or transcribe/translate audio files via /v1/audio/transcriptions and /v1/audio/translations.',
      zhCN: '提供文本转语音（/v1/audio/speech，返回音频二进制流）以及语音转文字（/v1/audio/transcriptions）与语音翻译（/v1/audio/translations）。',
      zhTW: '提供文字轉語音（/v1/audio/speech，回傳音訊二進位串流）以及語音轉文字（/v1/audio/transcriptions）與語音翻譯（/v1/audio/translations）。',
    },
    secondaryEndpoints: [
      {
        method: 'POST',
        path: '/v1/audio/transcriptions',
        description: {
          en: 'Transcribe audio files (multipart/form-data with file and model, e.g., whisper-1).',
          zhCN: '通过 multipart/form-data 上传音频文件与 model（如 whisper-1）进行语音识别转录。',
          zhTW: '透過 multipart/form-data 上傳音訊檔案與 model（如 whisper-1）進行語音辨識轉錄。',
        },
      },
      {
        method: 'POST',
        path: '/v1/audio/translations',
        description: {
          en: 'Translate spoken audio into English text (multipart/form-data).',
          zhCN: '将上传的音频文件翻译为英文文本（multipart/form-data）。',
          zhTW: '將上傳的音訊檔案翻譯為英文文字（multipart/form-data）。',
        },
      },
    ],
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key.',
          zhCN: '使用 Bearer 方式携带 API 密钥。',
          zhTW: '使用 Bearer 方式攜帶 API 金鑰。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON for speech synthesis; multipart/form-data for transcriptions.',
          zhCN: '语音合成使用 application/json；语音转录使用 multipart/form-data。',
          zhTW: '語音合成使用 application/json；語音轉錄使用 multipart/form-data。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'TTS model ID (e.g., tts-1, tts-1-hd, gpt-4o-mini-tts).',
          zhCN: '语音合成模型 ID（如 tts-1、tts-1-hd、gpt-4o-mini-tts）。',
          zhTW: '語音合成模型 ID（如 tts-1、tts-1-hd、gpt-4o-mini-tts）。',
        },
      },
      {
        name: 'input',
        type: 'string',
        required: true,
        description: {
          en: 'The text content to synthesize into spoken audio.',
          zhCN: '需要转换为语音的文本内容。',
          zhTW: '需要轉換為語音的文字內容。',
        },
      },
      {
        name: 'voice',
        type: 'string',
        required: true,
        description: {
          en: 'Voice preset such as alloy, echo, fable, onyx, nova, or shimmer.',
          zhCN: '音色名称，如 alloy、echo、fable、onyx、nova、shimmer。',
          zhTW: '音色名稱，如 alloy、echo、fable、onyx、nova、shimmer。',
        },
      },
      {
        name: 'response_format',
        type: 'string',
        required: false,
        defaultValue: 'mp3',
        description: {
          en: 'Audio format: mp3, opus, aac, flac, wav, or pcm.',
          zhCN: '输出音频格式：mp3、opus、aac、flac、wav 或 pcm。',
          zhTW: '輸出音訊格式：mp3、opus、aac、flac、wav 或 pcm。',
        },
      },
      {
        name: 'speed',
        type: 'number',
        required: false,
        defaultValue: '1.0',
        description: {
          en: 'Playback speed from 0.25 to 4.0.',
          zhCN: '语速倍率，范围 0.25 ~ 4.0。',
          zhTW: '語速倍率，範圍 0.25 ~ 4.0。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'audio-tts',
        label: {
          en: 'Speech Binary Headers',
          zhCN: '语音合成响应头（二进制）',
          zhTW: '語音合成回應標頭（二進位）',
        },
        language: 'plaintext',
        code: `HTTP/1.1 200 OK
Content-Type: audio/mpeg
Transfer-Encoding: chunked

<binary mp3 audio stream>`,
      },
      {
        id: 'audio-stt',
        label: {
          en: 'Transcription JSON',
          zhCN: '语音转录 JSON 返回',
          zhTW: '語音轉錄 JSON 回傳',
        },
        language: 'json',
        code: `{
  "text": "Welcome to the unified AI API gateway."
}`,
      },
    ],
  },

  'api-rerank': {
    id: 'api-rerank',
    titleKey: 'Rerank',
    protocol: {
      en: 'Cohere / Jina Rerank API',
      zhCN: 'Cohere / Jina 重排序协议',
      zhTW: 'Cohere / Jina 重排序協定',
    },
    method: 'POST',
    path: '/v1/rerank',
    description: {
      en: 'Rerank a list of candidate documents against a search query to dramatically improve RAG retrieval precision before sending context to a chat model.',
      zhCN: '针对检索查询对候选文档列表进行语义相关性打分并重排，常用于 RAG 检索后精排，显著提升上下文命中质量。',
      zhTW: '針對檢索查詢對候選文件清單進行語意相關性打分並重排，常用於 RAG 檢索後精排，顯著提升上下文命中品質。',
    },
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key.',
          zhCN: '使用 Bearer 方式携带 API 密钥。',
          zhTW: '使用 Bearer 方式攜帶 API 金鑰。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON request body.',
          zhCN: 'JSON 请求格式。',
          zhTW: 'JSON 請求格式。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'Rerank model ID (e.g., jina-reranker-v2-base-multilingual, rerank-v3.5, bge-reranker-v2-m3).',
          zhCN: '重排序模型 ID（如 jina-reranker-v2-base-multilingual、rerank-v3.5、bge-reranker-v2-m3）。',
          zhTW: '重排序模型 ID（如 jina-reranker-v2-base-multilingual、rerank-v3.5、bge-reranker-v2-m3）。',
        },
      },
      {
        name: 'query',
        type: 'string',
        required: true,
        description: {
          en: 'User search query to score documents against.',
          zhCN: '用于计算相关性的检索问题。',
          zhTW: '用於計算相關性的檢索問題。',
        },
      },
      {
        name: 'documents',
        type: 'string[]',
        required: true,
        description: {
          en: 'Candidate document strings to rank.',
          zhCN: '待排序的候选文档文本数组。',
          zhTW: '待排序的候選文件文字陣列。',
        },
      },
      {
        name: 'top_n',
        type: 'integer',
        required: false,
        description: {
          en: 'Maximum number of top-ranked results to return.',
          zhCN: '返回相关度最高的前 N 条结果。',
          zhTW: '回傳相關度最高的前 N 條結果。',
        },
      },
      {
        name: 'return_documents',
        type: 'boolean',
        required: false,
        defaultValue: 'false',
        description: {
          en: 'Include the original document text alongside each score.',
          zhCN: '设为 true 时在结果中一并返回原始文档文本。',
          zhTW: '設為 true 時在結果中一併回傳原始文件文字。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'rerank-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "id": "rerank-01j9m8q2k4",
  "results": [
    {
      "index": 0,
      "relevance_score": 0.9482,
      "document": {
        "text": "Set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in ~/.claude/settings.json."
      }
    },
    {
      "index": 2,
      "relevance_score": 0.1835,
      "document": {
        "text": "Use GET /v1/models to inspect available model IDs."
      }
    }
  ],
  "usage": {
    "total_tokens": 58
  }
}`,
      },
    ],
  },

  'api-video': {
    id: 'api-video',
    titleKey: 'Video Generation',
    protocol: {
      en: 'Async Video Task API',
      zhCN: '异步视频生成接口',
      zhTW: '非同步影片生成介面',
    },
    method: 'POST',
    path: '/v1/video/generations',
    description: {
      en: 'Submit asynchronous text-to-video or image-to-video jobs and poll task completion using the returned task_id. You can also track jobs in Console → Task Logs.',
      zhCN: '提交异步文生视频或图生视频任务，接口会立即返回 task_id，随后可通过轮询接口或在“控制台 → 任务日志”查看进度与视频下载链接。',
      zhTW: '提交非同步文生影片或圖生影片任務，介面會立即回傳 task_id，隨後可透過輪詢介面或在「控制台 → 任務日誌」查看進度與影片下載連結。',
    },
    secondaryEndpoints: [
      {
        method: 'GET',
        path: '/v1/video/generations/{task_id}',
        description: {
          en: 'Query generation status, progress, and output video URL.',
          zhCN: '按 task_id 查询任务状态、进度及最终生成的视频地址。',
          zhTW: '依 task_id 查詢任務狀態、進度及最終生成的影片位址。',
        },
      },
    ],
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key.',
          zhCN: '使用 Bearer 方式携带 API 密钥。',
          zhTW: '使用 Bearer 方式攜帶 API 金鑰。',
        },
      },
      {
        name: 'Content-Type',
        required: true,
        value: 'application/json',
        description: {
          en: 'JSON request body.',
          zhCN: 'JSON 请求格式。',
          zhTW: 'JSON 請求格式。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'string',
        required: true,
        description: {
          en: 'Video generation model ID available in Model Square.',
          zhCN: '在“模型广场”中可用的视频生成模型 ID。',
          zhTW: '在「模型廣場」中可用的影片生成模型 ID。',
        },
      },
      {
        name: 'prompt',
        type: 'string',
        required: true,
        description: {
          en: 'Visual scene and camera motion description.',
          zhCN: '视频画面、主体动作与运镜描述提示词。',
          zhTW: '影片畫面、主體動作與運鏡描述提示詞。',
        },
      },
      {
        name: 'image',
        type: 'string',
        required: false,
        description: {
          en: 'Optional reference image URL or data URI for image-to-video generation.',
          zhCN: '可选参考图 URL 或 Base64 Data URI（用于图生视频）。',
          zhTW: '可選參考圖 URL 或 Base64 Data URI（用於圖生影片）。',
        },
      },
      {
        name: 'duration',
        type: 'integer',
        required: false,
        description: {
          en: 'Target clip length in seconds (supported durations vary by model).',
          zhCN: '期望生成的视频时长（秒），可选值依具体模型而定。',
          zhTW: '期望生成的影片時長（秒），可選值依具體模型而定。',
        },
      },
      {
        name: 'aspect_ratio',
        type: 'string',
        required: false,
        description: {
          en: 'Frame ratio such as 16:9, 9:16, or 1:1.',
          zhCN: '画面比例，如 16:9、9:16 或 1:1。',
          zhTW: '畫面比例，如 16:9、9:16 或 1:1。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'video-submit',
        label: {
          en: 'Submit Response',
          zhCN: '提交任务返回',
          zhTW: '提交任務回傳',
        },
        language: 'json',
        code: `{
  "task_id": "video_01j9m8q2k4x7n5p3",
  "status": "IN_PROGRESS"
}`,
      },
      {
        id: 'video-poll',
        label: {
          en: 'Completed Poll Response',
          zhCN: '轮询完成返回',
          zhTW: '輪詢完成回傳',
        },
        language: 'json',
        code: `{
  "task_id": "video_01j9m8q2k4x7n5p3",
  "status": "SUCCESS",
  "progress": "100%",
  "data": {
    "url": "https://cdn.example.com/videos/video_01j9m8q2k4x7n5p3.mp4"
  }
}`,
      },
    ],
  },

  'api-models': {
    id: 'api-models',
    titleKey: 'List Models',
    protocol: {
      en: 'OpenAI / Anthropic / Gemini Models API',
      zhCN: '模型列表接口',
      zhTW: '模型清單介面',
    },
    method: 'GET',
    path: '/v1/models',
    description: {
      en: 'Retrieve all models permitted for your API key and token group. Passing Anthropic or Gemini headers returns the corresponding native response format.',
      zhCN: '获取当前 API 密钥及其所属分组允许访问的全部模型列表。默认返回 OpenAI 格式；传入 Anthropic 或 Gemini 请求头（或访问 /v1beta/models）将返回对应原生格式。',
      zhTW: '取得目前 API 金鑰及其所屬分組允許存取的全部模型清單。預設回傳 OpenAI 格式；傳入 Anthropic 或 Gemini 請求標頭（或存取 /v1beta/models）將回傳對應原生格式。',
    },
    secondaryEndpoints: [
      {
        method: 'GET',
        path: '/v1/models/{model}',
        description: {
          en: 'Retrieve metadata for a single model ID.',
          zhCN: '获取单个指定模型 ID 的信息。',
          zhTW: '取得單個指定模型 ID 的資訊。',
        },
      },
      {
        method: 'GET',
        path: '/v1beta/models',
        description: {
          en: 'List models in native Google Gemini format.',
          zhCN: '以 Google Gemini 原生格式列出可用模型。',
          zhTW: '以 Google Gemini 原生格式列出可用模型。',
        },
      },
    ],
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key (or x-api-key + anthropic-version for Anthropic format, x-goog-api-key for Gemini format).',
          zhCN: 'Bearer 方式传入 API 密钥（也可按 Anthropic / Gemini 请求头鉴权）。',
          zhTW: 'Bearer 方式傳入 API 金鑰（也可依 Anthropic / Gemini 請求標頭驗證）。',
        },
      },
    ],
    parameters: [],
    responseSamples: [
      {
        id: 'models-json',
        label: {
          en: 'Standard JSON',
          zhCN: '标准 JSON 返回',
          zhTW: '標準 JSON 回傳',
        },
        language: 'json',
        code: `{
  "object": "list",
  "data": [
    {
      "id": "gpt-4o-mini",
      "object": "model",
      "created": 1700000000,
      "owned_by": "openai"
    },
    {
      "id": "claude-sonnet-4-6",
      "object": "model",
      "created": 1700000000,
      "owned_by": "anthropic"
    },
    {
      "id": "gemini-2.5-flash",
      "object": "model",
      "created": 1700000000,
      "owned_by": "google"
    }
  ]
}`,
      },
    ],
  },

  'api-realtime': {
    id: 'api-realtime',
    titleKey: 'Realtime',
    protocol: {
      en: 'OpenAI Realtime WebSocket API',
      zhCN: 'OpenAI Realtime 实时协议',
      zhTW: 'OpenAI Realtime 即時協定',
    },
    method: 'WSS',
    path: '/v1/realtime?model=gpt-realtime',
    description: {
      en: 'Persistent WebSocket connection for low-latency, full-duplex text and audio streaming sessions.',
      zhCN: '基于 WebSocket 的低延迟全双工实时交互接口，适用于实时语音对话、打断恢复与流式音频/文本交互场景。',
      zhTW: '基於 WebSocket 的低延遲全雙工即時互動介面，適用於即時語音對話、打斷恢復與串流音訊／文字互動場景。',
    },
    headers: [
      {
        name: 'Authorization',
        required: true,
        value: 'Bearer sk-your-api-key',
        description: {
          en: 'Bearer API key passed in WebSocket handshake headers.',
          zhCN: '在 WebSocket 握手请求头中携带 Bearer 密钥。',
          zhTW: '在 WebSocket 握手請求標頭中攜帶 Bearer 金鑰。',
        },
      },
      {
        name: 'OpenAI-Beta',
        required: true,
        value: 'realtime=v1',
        description: {
          en: 'Realtime protocol version header.',
          zhCN: 'Realtime 协议标识头，固定为 realtime=v1。',
          zhTW: 'Realtime 協定識別標頭，固定為 realtime=v1。',
        },
      },
    ],
    parameters: [
      {
        name: 'model',
        type: 'query string',
        required: true,
        description: {
          en: 'Realtime model ID passed in the WebSocket query string (e.g., ?model=gpt-realtime).',
          zhCN: '通过查询参数指定实时模型 ID（如 ?model=gpt-realtime）。',
          zhTW: '透過查詢參數指定即時模型 ID（如 ?model=gpt-realtime）。',
        },
      },
    ],
    responseSamples: [
      {
        id: 'realtime-event',
        label: {
          en: 'Server Event Sample',
          zhCN: '服务端事件样本',
          zhTW: '伺服端事件樣本',
        },
        language: 'json',
        code: `{
  "event_id": "event_01j9m8q2k4",
  "type": "session.created",
  "session": {
    "id": "sess_01j9m8q2k4x7n5",
    "model": "gpt-realtime",
    "modalities": ["text", "audio"],
    "voice": "alloy",
    "input_audio_format": "pcm16",
    "output_audio_format": "pcm16"
  }
}`,
      },
    ],
  },
}
