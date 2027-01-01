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
import type { UserGuidePageData, UserGuidePageId } from '../types'

export const USER_GUIDE_PAGES: Record<UserGuidePageId, UserGuidePageData> = {
  'quick-start': {
    id: 'quick-start',
    titleKey: 'Quick Start',
    subtitle: {
      en: 'Everything you need as a user to create an account, generate an API key, and start calling AI models through a unified gateway.',
      zhCN: '面向普通用户的快速入门指南：完成账号注册、获取 API 密钥，并通过统一接口或客户端开始使用各类 AI 模型。',
      zhTW: '面向一般使用者的快速入門指南：完成帳號註冊、取得 API 金鑰，並透過統一介面或用戶端開始使用各類 AI 模型。',
    },
    sections: [
      {
        id: 'four-step-workflow',
        title: {
          en: 'Get Started in 4 Steps',
          zhCN: '四步快速上手',
          zhTW: '四步快速上手',
        },
        description: {
          en: 'You only need one account and one API key to access OpenAI, Anthropic Claude, Google Gemini, DeepSeek, and other supported models.',
          zhCN: '只需一个账号和一把 API 密钥，即可按统一规范调用 OpenAI、Claude、Gemini、DeepSeek 等多类模型。',
          zhTW: '只需一個帳號和一把 API 金鑰，即可依統一規範呼叫 OpenAI、Claude、Gemini、DeepSeek 等多類模型。',
        },
        steps: [
          {
            id: 'step-register',
            title: {
              en: '1. Create an Account & Sign In',
              zhCN: '1. 注册并登录账号',
              zhTW: '1. 註冊並登入帳號',
            },
            description: {
              en: 'Register with username and password, or use an enabled third-party provider (GitHub, Discord, OIDC, Passkey, etc.).',
              zhCN: '使用用户名和密码注册账号，或通过站点开启的第三方登录方式（如 GitHub、Discord、OIDC、Passkey 等）快速登录。',
              zhTW: '使用使用者名稱與密碼註冊帳號，或透過站點開啟的第三方登入方式（如 GitHub、Discord、OIDC、Passkey 等）快速登入。',
            },
          },
          {
            id: 'step-wallet',
            title: {
              en: '2. Check Balance or Top Up in Wallet',
              zhCN: '2. 在钱包中查看余额或充值',
              zhTW: '2. 在錢包中查看餘額或儲值',
            },
            description: {
              en: 'Open the Wallet page in the Console to view your available quota, redeem a gift code, or add funds via online payment methods.',
              zhCN: '进入控制台的“钱包”页面，查看当前可用额度，支持在线充值、使用兑换码或订阅套餐（以站点开放能力为准）。',
              zhTW: '進入控制台的「錢包」頁面，查看目前可用額度，支援線上儲值、使用兌換碼或訂閱方案（以站點開放能力為準）。',
            },
          },
          {
            id: 'step-key',
            title: {
              en: '3. Generate an API Key',
              zhCN: '3. 创建 API 密钥',
              zhTW: '3. 建立 API 金鑰',
            },
            description: {
              en: 'Navigate to API Keys in the Console and click Create. Optionally configure a quota cap, expiry date, model scope, or IP allowlist.',
              zhCN: '前往控制台的“API 密钥”页面新建令牌，可按需设置名称、有效期、额度上限、允许调用的模型列表与分组。',
              zhTW: '前往控制台的「API 金鑰」頁面新建權杖，可按需設定名稱、有效期限、額度上限、允許呼叫的模型清單與分組。',
            },
          },
          {
            id: 'step-call',
            title: {
              en: '4. Call Models via API, Playground, or Coding Clients',
              zhCN: '4. 通过 API、操练场或客户端调用模型',
              zhTW: '4. 透過 API、操練場或用戶端呼叫模型',
            },
            description: {
              en: 'Test prompts right inside the web Playground, integrate with SDKs in 7 languages, or connect Claude Code, Codex, and OpenCode.',
              zhCN: '可直接在网页“操练场”在线测试模型，或在业务代码中通过多语言 API 调用，也可一键接入 Claude Code、Codex、OpenCode 等编程工具。',
              zhTW: '可直接在網頁「操練場」線上測試模型，或在業務程式碼中透過多語言 API 呼叫，也可接入 Claude Code、Codex、OpenCode 等程式設計工具。',
            },
          },
        ],
      },
      {
        id: 'explore-docs',
        title: {
          en: 'Where to Go Next',
          zhCN: '常用入口导航',
          zhTW: '常用入口導覽',
        },
        cards: [
          {
            id: 'card-pricing',
            title: {
              en: 'Model Square & Pricing',
              zhCN: '模型广场与价格查询',
              zhTW: '模型廣場與價格查詢',
            },
            description: {
              en: 'Browse all available models, compare input/output token rates, and check which protocol endpoints each model supports.',
              zhCN: '查看站点全部可用模型、按量/按次计费标准、分组倍率以及每个模型支持的协议端点。',
              zhTW: '查看站點全部可用模型、按量／按次計費標準、分組倍率以及每個模型支援的協定端點。',
            },
            href: '/pricing',
            hrefLabelKey: 'Open Model Square',
          },
          {
            id: 'card-clients',
            title: {
              en: 'AI Coding Clients',
              zhCN: '客户端接入指南',
              zhTW: '用戶端接入指南',
            },
            description: {
              en: 'Copy-ready configuration guides for Claude Code, Codex, OpenCode, CC Switch, and Cherry Studio.',
              zhCN: '提供 Claude Code、Codex、OpenCode、CC Switch 与 Cherry Studio 的完整配置与排障指南。',
              zhTW: '提供 Claude Code、Codex、OpenCode、CC Switch 與 Cherry Studio 的完整設定與排錯指南。',
            },
            docPageId: 'client-claude-code',
            hrefLabelKey: 'View Client Guides',
          },
          {
            id: 'card-api',
            title: {
              en: 'AI Model API Reference',
              zhCN: 'AI 模型 API 接入',
              zhTW: 'AI 模型 API 接入',
            },
            description: {
              en: 'Endpoint specifications, request parameters, response samples, and runnable snippets in cURL, JavaScript, Python, Go, Rust, Java, and C#.',
              zhCN: '覆盖对话、Responses、Claude、Gemini、向量、图像、语音、重排、视频与实时接口，提供 7 种语言示例与返回样本。',
              zhTW: '涵蓋對話、Responses、Claude、Gemini、向量、圖像、語音、重排、影片與即時介面，提供 7 種語言範例與回傳樣本。',
            },
            docPageId: 'api-overview',
            hrefLabelKey: 'Browse API Docs',
          },
        ],
      },
      {
        id: 'key-concepts',
        title: {
          en: 'Core Concepts',
          zhCN: '核心概念说明',
          zhTW: '核心概念說明',
        },
        cards: [
          {
            id: 'concept-quota',
            title: {
              en: 'Quota & Billing',
              zhCN: '额度与计费',
              zhTW: '額度與計費',
            },
            description: {
              en: 'Requests are billed according to actual prompt/completion token usage (or per-call pricing for image/video models) and your token group multiplier.',
              zhCN: '模型调用依据实际输入/输出 Token 数量（或图像、视频模型的按次/按时长规则）与当前令牌所属分组倍率实时扣费。',
              zhTW: '模型呼叫依據實際輸入／輸出 Token 數量（或圖像、影片模型的按次／按時長規則）與目前權杖所屬分組倍率即時扣費。',
            },
          },
          {
            id: 'concept-group',
            title: {
              en: 'User & Token Groups',
              zhCN: '分组与路由',
              zhTW: '分組與路由',
            },
            description: {
              en: 'Each API key can be assigned to an available group (or Auto Group) to access specific model tiers and pricing multipliers.',
              zhCN: '每把 API 密钥可绑定到你拥有权限的分组（或自动分组），不同分组对应不同的可用模型范围与计费倍率。',
              zhTW: '每把 API 金鑰可綁定至你擁有權限的分組（或自動分組），不同分組對應不同的可用模型範圍與計費倍率。',
            },
          },
          {
            id: 'concept-protocols',
            title: {
              en: 'Multi-Protocol Compatibility',
              zhCN: '多协议兼容',
              zhTW: '多協定相容',
            },
            description: {
              en: 'Call models using standard OpenAI Chat/Responses, native Anthropic Messages, or native Google Gemini endpoints with the same API key.',
              zhCN: '同一把 API 密钥即可同时兼容 OpenAI Chat/Responses、Anthropic Messages 与 Google Gemini 原生协议。',
              zhTW: '同一把 API 金鑰即可同時相容 OpenAI Chat/Responses、Anthropic Messages 與 Google Gemini 原生協定。',
            },
          },
        ],
      },
    ],
  },

  'account-auth': {
    id: 'account-auth',
    titleKey: 'Sign Up & Sign In',
    subtitle: {
      en: 'How to register an account, sign in safely, recover your password, and protect your account with 2FA and Passkeys.',
      zhCN: '介绍账号注册、多种登录方式、密码找回，以及通过两步验证（2FA）、Passkey 与会话管理保护账号安全。',
      zhTW: '介紹帳號註冊、多種登入方式、密碼找回，以及透過兩步驟驗證（2FA）、Passkey 與工作階段管理保護帳號安全。',
    },
    sections: [
      {
        id: 'registration',
        title: {
          en: 'Account Registration',
          zhCN: '账号注册',
          zhTW: '帳號註冊',
        },
        description: {
          en: 'Open the Sign Up page to create your personal account. Available registration methods depend on what the site has enabled.',
          zhCN: '前往“注册”页面即可创建个人账号。具体支持的注册方式以站点实际开启的配置为准。',
          zhTW: '前往「註冊」頁面即可建立個人帳號。具體支援的註冊方式以站點實際開啟的設定為準。',
        },
        cards: [
          {
            id: 'reg-password',
            title: {
              en: 'Username & Password',
              zhCN: '用户名与密码注册',
              zhTW: '使用者名稱與密碼註冊',
            },
            description: {
              en: 'Choose a unique username and a strong password. If email verification is enabled, enter the verification code sent to your inbox.',
              zhCN: '设置唯一的用户名与高强度密码；若站点开启了邮箱验证或人机校验，请按提示完成验证码校验后提交。',
              zhTW: '設定唯一的使用者名稱與高強度密碼；若站點開啟了信箱驗證或人機校驗，請依提示完成驗證碼校驗後提交。',
            },
            href: '/sign-up',
            hrefLabelKey: 'Go to Sign Up',
          },
          {
            id: 'reg-oauth',
            title: {
              en: 'Third-Party OAuth Sign-Up',
              zhCN: '第三方账号快捷注册',
              zhTW: '第三方帳號快捷註冊',
            },
            description: {
              en: 'Click an enabled OAuth provider (such as GitHub, Discord, LinuxDO, WeChat, Telegram, or OIDC) on the sign-in screen to authorize and register automatically.',
              zhCN: '在登录页点击站点已启用的第三方登录按钮（如 GitHub、Discord、LinuxDO、微信、Telegram 或 OIDC），授权后即可自动创建并绑定账号。',
              zhTW: '在登入頁點擊站點已啟用的第三方登入按鈕（如 GitHub、Discord、LinuxDO、微信、Telegram 或 OIDC），授權後即可自動建立並綁定帳號。',
            },
          },
          {
            id: 'reg-invite',
            title: {
              en: 'Invitation / Referral Code',
              zhCN: '邀请链接与推荐码',
              zhTW: '邀請連結與推薦碼',
            },
            description: {
              en: 'If you received an invitation link (?aff=...) from another user, opening that link automatically associates the referral during sign-up.',
              zhCN: '如果通过好友分享的邀请链接（含 ?aff= 参数）访问本站，注册时系统会自动记录邀请关系。',
              zhTW: '如果透過好友分享的邀請連結（含 ?aff= 參數）造訪本站，註冊時系統會自動記錄邀請關係。',
            },
          },
        ],
      },
      {
        id: 'sign-in-recovery',
        title: {
          en: 'Sign In & Password Recovery',
          zhCN: '登录与找回密码',
          zhTW: '登入與找回密碼',
        },
        cards: [
          {
            id: 'login-methods',
            title: {
              en: 'Supported Sign-In Methods',
              zhCN: '支持的登录方式',
              zhTW: '支援的登入方式',
            },
            description: {
              en: 'Sign in using your username/email and password, a registered Passkey (WebAuthn), or any linked OAuth account.',
              zhCN: '支持用户名/邮箱 + 密码登录、已绑定的 Passkey 无密码登录，以及已关联的第三方 OAuth 账号一键登录。',
              zhTW: '支援使用者名稱／信箱＋密碼登入、已綁定的 Passkey 無密碼登入，以及已關聯的第三方 OAuth 帳號一鍵登入。',
            },
            href: '/sign-in',
            hrefLabelKey: 'Go to Sign In',
          },
          {
            id: 'login-2fa',
            title: {
              en: 'Two-Factor Authentication (2FA)',
              zhCN: '两步验证（2FA）',
              zhTW: '兩步驟驗證（2FA）',
            },
            description: {
              en: 'When 2FA is enabled on your account, enter the 6-digit TOTP code from your authenticator app (or a one-time backup code) after entering your password.',
              zhCN: '开启 2FA 后，密码校验通过后需输入验证器应用（如 Google Authenticator、1Password 等）生成的 6 位动态验证码，或使用一次性备用恢复码。',
              zhTW: '開啟 2FA 後，密碼校驗通過後需輸入驗證器應用生成的 6 位動態驗證碼，或使用一次性備用恢復碼。',
            },
          },
          {
            id: 'forgot-password',
            title: {
              en: 'Resetting a Forgotten Password',
              zhCN: '忘记密码重置',
              zhTW: '忘記密碼重設',
            },
            description: {
              en: 'If you bound an email address to your account, use the Forgot Password link on the sign-in page to receive a password reset link by email.',
              zhCN: '只要账号已绑定邮箱，可在登录页点击“忘记密码”，输入绑定邮箱并查收重置邮件即可重新设置密码。',
              zhTW: '只要帳號已綁定信箱，可在登入頁點擊「忘記密碼」，輸入綁定信箱並查收重設郵件即可重新設定密碼。',
            },
            href: '/forgot-password',
            hrefLabelKey: 'Reset Password',
          },
        ],
      },
      {
        id: 'account-security',
        title: {
          en: 'Profile & Security Best Practices',
          zhCN: '个人资料与账号安全建议',
          zhTW: '個人資料與帳號安全建議',
        },
        cards: [
          {
            id: 'sec-2fa-passkey',
            title: {
              en: 'Enable 2FA & Passkeys',
              zhCN: '启用两步验证与通行密钥',
              zhTW: '啟用兩步驟驗證與通行金鑰',
            },
            description: {
              en: 'Visit Security & Access in the Console to bind an authenticator app (TOTP), register hardware or biometric Passkeys, and manage linked OAuth providers.',
              zhCN: '在控制台的“安全与访问”页面中，可开启 TOTP 两步验证、添加生物识别或硬件 Passkey，并绑定/解绑邮箱与第三方登录。',
              zhTW: '在控制台的「安全與存取」頁面中，可開啟 TOTP 兩步驟驗證、新增生物辨識或硬體 Passkey，並綁定／解綁信箱與第三方登入。',
            },
            href: '/security',
            hrefLabelKey: 'Open Security & Access',
          },
          {
            id: 'sec-sessions',
            title: {
              en: 'Active Login Sessions',
              zhCN: '管理活跃登录会话',
              zhTW: '管理活躍登入工作階段',
            },
            description: {
              en: 'Review devices currently signed in to your account and immediately revoke any session you do not recognize.',
              zhCN: '在“安全与访问”中可随时查看当前所有活跃登录设备，发现异常会话可一键强制下线。',
              zhTW: '在「安全與存取」中可隨時查看目前所有活躍登入裝置，發現異常工作階段可一鍵強制登出。',
            },
          },
        ],
        callout: {
          tone: 'warning',
          title: {
            en: 'Keep Your API Keys Private',
            zhCN: '妥善保管你的 API 密钥',
            zhTW: '妥善保管你的 API 金鑰',
          },
          body: {
            en: 'Never hardcode sk-... keys in frontend bundles or commit them to public Git repositories. Store keys in environment variables, and set quota or model restrictions on every key you issue.',
            zhCN: '切勿将 sk-... 密钥硬编码在浏览器前端代码或提交至公开 Git 仓库。建议通过环境变量注入密钥，并为不同用途的密钥单独设置额度上限、有效期和允许调用的模型范围。',
            zhTW: '切勿將 sk-... 金鑰硬編碼在瀏覽器前端程式碼或提交至公開 Git 儲存庫。建議透過環境變數注入金鑰，並為不同用途的金鑰單獨設定額度上限、有效期限和允許呼叫的模型範圍。',
          },
        },
      },
    ],
  },

  'console-guide': {
    id: 'console-guide',
    titleKey: 'Console Guide',
    subtitle: {
      en: 'A practical tour of every user-facing feature inside the Console: Dashboard, API Keys, Playground, Usage Logs, Wallet, and Model Square.',
      zhCN: '详细介绍控制台面向普通用户的全部核心功能，包括仪表盘、API 密钥、操练场、使用日志、钱包与模型广场。',
      zhTW: '詳細介紹控制台面向一般使用者的全部核心功能，包括儀表板、API 金鑰、操練場、使用日誌、錢包與模型廣場。',
    },
    sections: [
      {
        id: 'console-overview-keys',
        title: {
          en: 'Dashboard & API Keys',
          zhCN: '仪表盘与 API 密钥',
          zhTW: '儀表板與 API 金鑰',
        },
        cards: [
          {
            id: 'mod-dashboard',
            title: {
              en: 'Overview & Usage Dashboard',
              zhCN: '数据概览与模型看板',
              zhTW: '數據概覽與模型看板',
            },
            description: {
              en: 'Monitor your remaining balance, historical spend, request volume, token consumption breakdown by model, and system announcements.',
              zhCN: '查看账户剩余额度、历史消费、请求次数、各模型 Token 消耗占比、可用接口线路以及平台公告。',
              zhTW: '查看帳戶剩餘額度、歷史消費、請求次數、各模型 Token 消耗佔比、可用介面線路以及平台公告。',
            },
            href: '/dashboard/overview',
            hrefLabelKey: 'Open Dashboard',
          },
          {
            id: 'mod-api-keys',
            title: {
              en: 'API Key Management',
              zhCN: 'API 密钥管理',
              zhTW: 'API 金鑰管理',
            },
            description: {
              en: 'Create and manage sk-... tokens for applications and CLI tools, with fine-grained controls for safety and budgeting.',
              zhCN: '创建、复制、编辑、启用/禁用或删除用于 API 与客户端调用的 sk-... 令牌，支持精细化权限控制。',
              zhTW: '建立、複製、編輯、啟用／停用或刪除用於 API 與用戶端呼叫的 sk-... 權杖，支援精細化權限控制。',
            },
            bullets: [
              {
                en: 'Quota cap & expiration time: limit maximum spend or set automatic expiration.',
                zhCN: '额度上限与过期时间：可设为无限额度或限定单把密钥的最大消耗与有效期。',
                zhTW: '額度上限與到期時間：可設為無限額度或限定單把金鑰的最大消耗與有效期限。',
              },
              {
                en: 'Model & IP restrictions: restrict a key to specific models and trusted source IPs.',
                zhCN: '模型与 IP 白名单：限制密钥只能调用指定模型，或仅允许特定来源 IP 访问。',
                zhTW: '模型與 IP 白名單：限制金鑰只能呼叫指定模型，或僅允許特定來源 IP 存取。',
              },
              {
                en: 'Group selection & quick import: pick a token group and use one-click CC Switch / Chat links.',
                zhCN: '分组选择与快捷导入：支持指定令牌分组，并可一键导入 CC Switch 或打开对话应用。',
                zhTW: '分組選擇與快捷匯入：支援指定權杖分組，並可一鍵匯入 CC Switch 或開啟對話應用。',
              },
            ],
            href: '/keys',
            hrefLabelKey: 'Manage API Keys',
          },
        ],
      },
      {
        id: 'console-playground-logs',
        title: {
          en: 'Playground, Logs & Model Discovery',
          zhCN: '在线测试、使用日志与模型广场',
          zhTW: '線上測試、使用日誌與模型廣場',
        },
        cards: [
          {
            id: 'mod-playground',
            title: {
              en: 'Playground & Chat',
              zhCN: '操练场与在线对话',
              zhTW: '操練場與線上對話',
            },
            description: {
              en: 'Experiment with models directly in the browser without writing code. Customize system instructions, temperature, and output length.',
              zhCN: '无需编写代码即可在浏览器中直接测试对话模型，灵活调节 System Prompt、Temperature、最大输出长度等参数。',
              zhTW: '無需撰寫程式碼即可在瀏覽器中直接測試對話模型，靈活調節 System Prompt、Temperature、最大輸出長度等參數。',
            },
            href: '/playground',
            hrefLabelKey: 'Open Playground',
          },
          {
            id: 'mod-logs',
            title: {
              en: 'Usage Logs & Task Logs',
              zhCN: '使用日志与异步任务日志',
              zhTW: '使用日誌與非同步任務日誌',
            },
            description: {
              en: 'Inspect every API call with timestamps, model name, prompt/completion tokens, billed quota, latency, and error details.',
              zhCN: '逐条追踪你的每次调用记录，查看模型、输入/输出 Token 数、耗时、扣费明细与失败原因；图像/视频等异步任务可在“任务日志”查看进度。',
              zhTW: '逐條追蹤你的每次呼叫紀錄，查看模型、輸入／輸出 Token 數、耗時、扣費明細與失敗原因；圖像／影片等非同步任務可在「任務日誌」查看進度。',
            },
            href: '/usage-logs/common',
            hrefLabelKey: 'View Usage Logs',
          },
          {
            id: 'mod-models',
            title: {
              en: 'Model Square & Rankings',
              zhCN: '模型广场与排行榜',
              zhTW: '模型廣場與排行榜',
            },
            description: {
              en: 'Filter models by vendor, capability, endpoint type, and group multiplier. View each model’s exact pricing and live popularity rankings.',
              zhCN: '按厂商、能力标签、支持协议和分组倍率筛选模型，查看精确计费详情；在“排行榜”了解当前热门模型趋势。',
              zhTW: '依廠商、能力標籤、支援協定與分組倍率篩選模型，查看精確計費詳情；在「排行榜」了解目前熱門模型趨勢。',
            },
            href: '/pricing',
            hrefLabelKey: 'Explore Models',
          },
        ],
      },
      {
        id: 'console-wallet-profile',
        title: {
          en: 'Wallet, Billing & Profile',
          zhCN: '钱包、账单与个人设置',
          zhTW: '錢包、帳單與個人設定',
        },
        cards: [
          {
            id: 'mod-wallet',
            title: {
              en: 'Wallet, Top-Up & Subscriptions',
              zhCN: '钱包充值、兑换码与订阅',
              zhTW: '錢包儲值、兌換碼與訂閱',
            },
            description: {
              en: 'Top up your balance via supported payment gateways, redeem prepaid codes, subscribe to available plans, inspect billing history, and claim affiliate rewards.',
              zhCN: '支持在线充值、输入兑换码兑换额度、购买站点开放的订阅套餐、查看账单记录，以及将邀请返佣划转至可用余额。',
              zhTW: '支援線上儲值、輸入兌換碼兌換額度、購買站點開放的訂閱方案、查看帳單紀錄，以及將邀請返佣劃轉至可用餘額。',
            },
            href: '/wallet',
            hrefLabelKey: 'Open Wallet',
          },
          {
            id: 'mod-profile',
            title: {
              en: 'Profile & Preferences',
              zhCN: '个人资料与偏好设置',
              zhTW: '個人資料與偏好設定',
            },
            description: {
              en: 'Update your display name, configure low-balance quota alerts, customize sidebar visibility, and switch interface theme or language.',
              zhCN: '修改个人昵称、配置低余额预警提醒、调整控制台侧边栏显示项，以及随时切换明暗主题和界面语言。',
              zhTW: '修改個人暱稱、設定低餘額預警提醒、調整控制台側邊欄顯示項，以及隨時切換明暗主題與介面語言。',
            },
            href: '/profile',
            hrefLabelKey: 'Open Profile',
          },
        ],
        callout: {
          tone: 'tip',
          title: {
            en: 'Tip: Check Model Pricing Before Batch Jobs',
            zhCN: '提示：批量调用前先确认模型倍率与协议',
            zhTW: '提示：批次呼叫前先確認模型倍率與協定',
          },
          body: {
            en: 'Open Model Square to confirm the exact model ID, supported endpoint type (OpenAI Chat, Responses, Claude Messages, or Gemini), and token price before launching large automated workloads.',
            zhCN: '在启动大批量脚本或 Agent 任务前，建议先在“模型广场”核对准确的模型 ID、支持的接口协议以及当前分组下的单价，并配合令牌额度上限控制预算。',
            zhTW: '在啟動大批次腳本或 Agent 任務前，建議先在「模型廣場」核對準確的模型 ID、支援的介面協定以及目前分組下的單價，並配合權杖額度上限控制預算。',
          },
        },
      },
    ],
  },
}
