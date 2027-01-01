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
import type { ClientGuideData, ClientGuidePageId } from '../types'

export const CLIENT_GUIDES: Record<ClientGuidePageId, ClientGuideData> = {
  'client-claude-code': {
    id: 'client-claude-code',
    titleKey: 'Claude Code',
    badge: {
      en: 'Anthropic Messages Protocol',
      zhCN: 'Anthropic Messages 协议',
      zhTW: 'Anthropic Messages 協定',
    },
    subtitle: {
      en: 'Connect Claude Code CLI and Claude Code Desktop App directly to your API key for terminal and GUI agentic coding.',
      zhCN: '配置 Claude Code CLI 命令行工具与桌面端应用接入本平台，使用自有 API 密钥完成代码编写、重构与调试。',
      zhTW: '設定 Claude Code CLI 命令列工具與桌面端應用接入本平台，使用自有 API 金鑰完成程式撰寫、重構與除錯。',
    },
    endpointValue: (baseUrl) => baseUrl,
    endpointNote: {
      en: 'Use the root URL WITHOUT /v1 or a trailing slash — Claude Code appends /v1/messages automatically.',
      zhCN: '请填写站点根地址，不要附加 /v1 或末尾斜杠；Claude Code 会自动拼接 /v1/messages。',
      zhTW: '請填寫站點根位址，不要附加 /v1 或末尾斜線；Claude Code 會自動拼接 /v1/messages。',
    },
    prerequisites: [
      {
        en: 'Create an API key (sk-...) in Console → API Keys with permission to call Claude models (e.g., claude-sonnet-4-6, claude-opus-4-6, claude-haiku-4-5).',
        zhCN: '在“控制台 → API 密钥”创建一枚可用令牌（sk-...），并确保其所属分组包含 Claude 系列模型（如 claude-sonnet-4-6、claude-opus-4-6、claude-haiku-4-5）。',
        zhTW: '在「控制台 → API 金鑰」建立一枚可用權杖（sk-...），並確保其所屬分組包含 Claude 系列模型（如 claude-sonnet-4-6、claude-opus-4-6、claude-haiku-4-5）。',
      },
      {
        en: 'If you previously signed in to an official Anthropic account inside Claude Code, run /logout first to avoid credential conflicts.',
        zhCN: '若此前在 Claude Code 中登录过官方账号，建议先执行 /logout 清除旧会话，避免认证方式冲突。',
        zhTW: '若此前在 Claude Code 中登入過官方帳號，建議先執行 /logout 清除舊工作階段，避免驗證方式衝突。',
      },
    ],
    callout: {
      tone: 'warning',
      title: {
        en: 'Do NOT Append /v1 to ANTHROPIC_BASE_URL',
        zhCN: '注意：ANTHROPIC_BASE_URL 不要加 /v1',
        zhTW: '注意：ANTHROPIC_BASE_URL 不要加 /v1',
      },
      body: {
        en: 'Appending /v1 causes Claude Code to request /v1/v1/messages and return 404 Not Found. Always set ANTHROPIC_BASE_URL to the bare origin shown above.',
        zhCN: '如果填写了 /v1，Claude Code 会请求 /v1/v1/messages 并返回 404 错误。请直接复制上方不带 /v1 的根地址。',
        zhTW: '如果填寫了 /v1，Claude Code 會請求 /v1/v1/messages 並回傳 404 錯誤。請直接複製上方不帶 /v1 的根位址。',
      },
    },
    tabs: [
      {
        id: 'claude-cli',
        label: {
          en: 'CLI (Terminal)',
          zhCN: 'CLI 命令行',
          zhTW: 'CLI 命令列',
        },
        summary: {
          en: 'Recommended persistent configuration via ~/.claude/settings.json, or temporary shell environment variables.',
          zhCN: '推荐通过 ~/.claude/settings.json 持久化配置，也可使用终端环境变量按会话生效。',
          zhTW: '推薦透過 ~/.claude/settings.json 持久化設定，也可使用終端環境變數按工作階段生效。',
        },
        steps: [
          {
            id: 'claude-cli-install',
            title: {
              en: '1. Install Claude Code CLI',
              zhCN: '1. 安装 Claude Code CLI',
              zhTW: '1. 安裝 Claude Code CLI',
            },
            description: {
              en: 'Install via the official native installer or npm (requires Node.js 18+).',
              zhCN: '使用官方一键安装脚本或 npm 全局安装（需 Node.js 18+）。',
              zhTW: '使用官方一鍵安裝腳本或 npm 全域安裝（需 Node.js 18+）。',
            },
            shellTabs: {
              id: 'claude-install-shell',
              unix: {
                id: 'claude-install-unix',
                title: {
                  en: 'macOS / Linux',
                  zhCN: 'macOS / Linux',
                  zhTW: 'macOS / Linux',
                },
                language: 'bash',
                code: () => `# Official native installer (recommended)
curl -fsSL https://claude.ai/install.sh | bash

# Or install via npm
npm install -g @anthropic-ai/claude-code`,
              },
              windows: {
                id: 'claude-install-win',
                title: {
                  en: 'Windows (PowerShell)',
                  zhCN: 'Windows（PowerShell）',
                  zhTW: 'Windows（PowerShell）',
                },
                language: 'powershell',
                code: () => `# Official native installer
irm https://claude.ai/install.ps1 | iex

# Or install via npm
npm install -g @anthropic-ai/claude-code`,
              },
            },
          },
          {
            id: 'claude-cli-settings',
            title: {
              en: '2. Configure ~/.claude/settings.json (Recommended)',
              zhCN: '2. 配置 ~/.claude/settings.json（推荐）',
              zhTW: '2. 設定 ~/.claude/settings.json（推薦）',
            },
            description: {
              en: 'Create or edit ~/.claude/settings.json on macOS/Linux (or %USERPROFILE%\\.claude\\settings.json on Windows) and add the env block below. Replace sk-your-api-key with your actual API key.',
              zhCN: '在 macOS/Linux 编辑 ~/.claude/settings.json（Windows 为 %USERPROFILE%\\.claude\\settings.json），写入以下 env 配置并将 sk-your-api-key 替换为你的真实密钥。',
              zhTW: '在 macOS/Linux 編輯 ~/.claude/settings.json（Windows 為 %USERPROFILE%\\.claude\\settings.json），寫入以下 env 設定並將 sk-your-api-key 替換為你的真實金鑰。',
            },
            snippets: [
              {
                id: 'claude-settings-json',
                title: {
                  en: '~/.claude/settings.json',
                  zhCN: '~/.claude/settings.json',
                  zhTW: '~/.claude/settings.json',
                },
                filename: 'settings.json',
                language: 'json',
                code: (baseUrl) => `{
  "env": {
    "ANTHROPIC_BASE_URL": "${baseUrl}",
    "ANTHROPIC_AUTH_TOKEN": "sk-your-api-key",
    "ANTHROPIC_MODEL": "claude-sonnet-4-6",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "claude-opus-4-6",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "claude-sonnet-4-6",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "claude-haiku-4-5",
    "API_TIMEOUT_MS": "600000"
  }
}`,
              },
            ],
          },
          {
            id: 'claude-cli-env',
            title: {
              en: 'Alternative: Shell Environment Variables',
              zhCN: '备选：通过终端环境变量配置',
              zhTW: '備選：透過終端環境變數設定',
            },
            description: {
              en: 'If you prefer keeping keys in your shell profile (~/.zshrc, ~/.bashrc, or PowerShell profile) instead of settings.json:',
              zhCN: '若希望通过环境变量管理配置，可将以下内容加入 ~/.zshrc、~/.bashrc 或 PowerShell 配置中：',
              zhTW: '若希望透過環境變數管理設定，可將以下內容加入 ~/.zshrc、~/.bashrc 或 PowerShell 設定中：',
            },
            shellTabs: {
              id: 'claude-env-shell',
              unix: {
                id: 'claude-env-unix',
                title: {
                  en: 'macOS / Linux (zsh / bash)',
                  zhCN: 'macOS / Linux (zsh / bash)',
                  zhTW: 'macOS / Linux (zsh / bash)',
                },
                language: 'bash',
                code: (baseUrl) => `export ANTHROPIC_BASE_URL="${baseUrl}"
export ANTHROPIC_AUTH_TOKEN="sk-your-api-key"
export ANTHROPIC_MODEL="claude-sonnet-4-6"`,
              },
              windows: {
                id: 'claude-env-win',
                title: {
                  en: 'Windows (PowerShell)',
                  zhCN: 'Windows（PowerShell）',
                  zhTW: 'Windows（PowerShell）',
                },
                language: 'powershell',
                code: (baseUrl) => `$env:ANTHROPIC_BASE_URL="${baseUrl}"
$env:ANTHROPIC_AUTH_TOKEN="sk-your-api-key"
$env:ANTHROPIC_MODEL="claude-sonnet-4-6"`,
              },
            },
          },
          {
            id: 'claude-cli-verify',
            title: {
              en: '3. Launch & Verify Connection',
              zhCN: '3. 启动并验证连接',
              zhTW: '3. 啟動並驗證連線',
            },
            description: {
              en: 'Open a new terminal inside your project folder, run claude, and enter /status to confirm your Base URL and active model.',
              zhCN: '重新打开终端并进入项目目录，运行 claude 启动会话；输入 /status 检查显示的 Base URL 与模型是否与配置一致。',
              zhTW: '重新開啟終端並進入專案目錄，執行 claude 啟動工作階段；輸入 /status 檢查顯示的 Base URL 與模型是否與設定一致。',
            },
            snippets: [
              {
                id: 'claude-verify-cmd',
                title: { en: 'Terminal', zhCN: '终端验证', zhTW: '終端驗證' },
                language: 'bash',
                code: () => `cd /path/to/your-project
claude
# Inside Claude Code, run:
# /status`,
              },
            ],
          },
        ],
      },
      {
        id: 'claude-desktop',
        label: {
          en: 'Desktop App',
          zhCN: '桌面端（Desktop App）',
          zhTW: '桌面端（Desktop App）',
        },
        summary: {
          en: 'Use the Claude Code Desktop App on macOS or Windows with your custom API gateway via shared user settings.',
          zhCN: '在 macOS 或 Windows 桌面端应用中配置自定义接入点，通过共享的用户级 settings.json 让桌面端稳定读取网关地址与密钥。',
          zhTW: '在 macOS 或 Windows 桌面端應用中設定自訂接入點，透過共享的使用者級 settings.json 讓桌面端穩定讀取閘道位址與金鑰。',
        },
        callout: {
          tone: 'info',
          title: {
            en: 'Why Desktop Apps Need settings.json',
            zhCN: '为什么桌面端需要写入 settings.json',
            zhTW: '為什麼桌面端需要寫入 settings.json',
          },
          body: {
            en: 'GUI apps launched from the macOS Dock or Windows Start Menu do not inherit variables exported in ~/.zshrc or ~/.bashrc. Writing your env block into ~/.claude/settings.json ensures Claude Code Desktop loads the custom endpoint reliably.',
            zhCN: '从 macOS 程序坞或 Windows 开始菜单启动的桌面端应用不会自动继承 ~/.zshrc 或 ~/.bashrc 中的终端环境变量。将配置写入 ~/.claude/settings.json 是桌面端最稳定的生效方式。',
            zhTW: '從 macOS Dock 或 Windows 開始功能表啟動的桌面端應用不會自動繼承 ~/.zshrc 或 ~/.bashrc 中的終端環境變數。將設定寫入 ~/.claude/settings.json 是桌面端最穩定的生效方式。',
          },
        },
        steps: [
          {
            id: 'claude-desk-install',
            title: {
              en: '1. Install Claude Desktop (with Code Mode)',
              zhCN: '1. 安装桌面端应用',
              zhTW: '1. 安裝桌面端應用',
            },
            description: {
              en: 'Download and install the latest Claude Desktop app for macOS or Windows, then switch to the Code workspace tab.',
              zhCN: '下载安装最新版 macOS 或 Windows 桌面客户端，并切换到内置的 Code 工作区。',
              zhTW: '下載安裝最新版 macOS 或 Windows 桌面用戶端，並切換到內建的 Code 工作區。',
            },
          },
          {
            id: 'claude-desk-config',
            title: {
              en: '2. Write User-Level settings.json',
              zhCN: '2. 写入用户级 settings.json 配置',
              zhTW: '2. 寫入使用者級 settings.json 設定',
            },
            description: {
              en: 'Create the .claude folder in your user home directory if it does not exist, then save settings.json with your gateway URL and API key. You can also import this profile in one click using CC Switch from Console → API Keys.',
              zhCN: '在用户主目录创建 .claude 文件夹（如不存在）并保存 settings.json。也可直接在“控制台 → API 密钥”中点击“CC Switch”一键导入配置。',
              zhTW: '在使用者主目錄建立 .claude 資料夾（如不存在）並儲存 settings.json。也可直接在「控制台 → API 金鑰」中點擊「CC Switch」一鍵匯入設定。',
            },
            shellTabs: {
              id: 'claude-desk-path',
              unix: {
                id: 'claude-desk-unix',
                title: {
                  en: 'macOS (~/.claude/settings.json)',
                  zhCN: 'macOS (~/.claude/settings.json)',
                  zhTW: 'macOS (~/.claude/settings.json)',
                },
                filename: 'settings.json',
                language: 'bash',
                code: (baseUrl) => `mkdir -p ~/.claude
cat <<'EOF' > ~/.claude/settings.json
{
  "env": {
    "ANTHROPIC_BASE_URL": "${baseUrl}",
    "ANTHROPIC_AUTH_TOKEN": "sk-your-api-key",
    "ANTHROPIC_MODEL": "claude-sonnet-4-6"
  }
}
EOF`,
              },
              windows: {
                id: 'claude-desk-win',
                title: {
                  en: 'Windows (%USERPROFILE%\\.claude\\settings.json)',
                  zhCN: 'Windows (%USERPROFILE%\\.claude\\settings.json)',
                  zhTW: 'Windows (%USERPROFILE%\\.claude\\settings.json)',
                },
                filename: 'settings.json',
                language: 'powershell',
                code: (
                  baseUrl
                ) => `New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\\.claude" | Out-Null
@'
{
  "env": {
    "ANTHROPIC_BASE_URL": "${baseUrl}",
    "ANTHROPIC_AUTH_TOKEN": "sk-your-api-key",
    "ANTHROPIC_MODEL": "claude-sonnet-4-6"
  }
}
'@ | Set-Content -Encoding UTF8 "$env:USERPROFILE\\.claude\\settings.json"`,
              },
            },
          },
          {
            id: 'claude-desk-restart',
            title: {
              en: '3. Fully Restart & Verify in Local Environment',
              zhCN: '3. 完全重启桌面端并在本地环境中验证',
              zhTW: '3. 完全重啟桌面端並在本地環境中驗證',
            },
            description: {
              en: 'Fully quit the desktop app (Cmd + Q on macOS, or Exit from the Windows system tray) and relaunch it. Start a Local session in the Code tab and confirm requests appear in Console → Usage Logs.',
              zhCN: '完全退出桌面客户端（macOS 按 Cmd + Q，Windows 从托盘彻底退出）后重新打开。在 Code 标签页选择本地环境（Local）发起对话，并在“控制台 → 使用日志”中确认请求已成功命中本平台。',
              zhTW: '完全退出桌面用戶端（macOS 按 Cmd + Q，Windows 從系統匣徹底退出）後重新開啟。在 Code 分頁選擇本地環境（Local）發起對話，並在「控制台 → 使用日誌」中確認請求已成功命中本平台。',
            },
          },
        ],
      },
    ],
    usageTips: [
      {
        id: 'cc-tip-status',
        command: '/status',
        description: {
          en: 'Inspect the active Anthropic Base URL, auth mode, and selected model.',
          zhCN: '查看当前生效的 Base URL、认证方式与正在使用的模型。',
          zhTW: '查看目前生效的 Base URL、驗證方式與正在使用的模型。',
        },
      },
      {
        id: 'cc-tip-model',
        command: '/model',
        description: {
          en: 'Switch between Sonnet, Opus, and Haiku models during a session.',
          zhCN: '在会话中随时切换 Sonnet、Opus 或 Haiku 模型。',
          zhTW: '在工作階段中隨時切換 Sonnet、Opus 或 Haiku 模型。',
        },
      },
      {
        id: 'cc-tip-compact',
        command: '/compact',
        description: {
          en: 'Summarize long conversation history to save context tokens and cost.',
          zhCN: '压缩较长的上下文历史，减少 Token 消耗与费用。',
          zhTW: '壓縮較長的上下文歷史，減少 Token 消耗與費用。',
        },
      },
    ],
    troubleshooting: [
      {
        id: 'cc-faq-404',
        question: {
          en: 'Requests fail with 404 Not Found',
          zhCN: '请求返回 404 Not Found 怎么办？',
          zhTW: '請求回傳 404 Not Found 怎麼辦？',
        },
        answer: {
          en: 'Remove /v1 and any trailing slash from ANTHROPIC_BASE_URL. Claude Code automatically appends /v1/messages.',
          zhCN: '请检查 ANTHROPIC_BASE_URL 末尾是否多写了 /v1 或斜杠。去掉 /v1 后重启终端或桌面端即可解决。',
          zhTW: '請檢查 ANTHROPIC_BASE_URL 末尾是否多寫了 /v1 或斜線。去掉 /v1 後重啟終端或桌面端即可解決。',
        },
      },
      {
        id: 'cc-faq-401',
        question: {
          en: 'Authentication error (401) or prompted to sign in again',
          zhCN: '提示 401 鉴权失败或一直要求登录官方账号？',
          zhTW: '提示 401 驗證失敗或一直要求登入官方帳號？',
        },
        answer: {
          en: 'Verify your API key is enabled and has remaining quota in Console → API Keys. If you previously signed in with an Anthropic account, run /logout inside Claude Code and ensure ANTHROPIC_AUTH_TOKEN is set in ~/.claude/settings.json.',
          zhCN: '请先在“控制台 → API 密钥”确认令牌处于启用状态且余额充足；如曾登录过官方账号，请在 Claude Code 内执行 /logout，并确认 ~/.claude/settings.json 中的 ANTHROPIC_AUTH_TOKEN 无多余空格。',
          zhTW: '請先在「控制台 → API 金鑰」確認權杖處於啟用狀態且餘額充足；如曾登入過官方帳號，請在 Claude Code 內執行 /logout，並確認 ~/.claude/settings.json 中的 ANTHROPIC_AUTH_TOKEN 無多餘空格。',
        },
      },
      {
        id: 'cc-faq-model',
        question: {
          en: 'Model not available or permission denied',
          zhCN: '提示模型不可用或无权限调用？',
          zhTW: '提示模型不可用或無權限呼叫？',
        },
        answer: {
          en: 'Check Model Square for the exact Claude model IDs enabled on this site and set ANTHROPIC_MODEL / ANTHROPIC_DEFAULT_*_MODEL in settings.json accordingly.',
          zhCN: '前往“模型广场”查看本站当前开放的 Claude 模型准确名称，并将其填入 settings.json 的 ANTHROPIC_MODEL 及对应默认模型字段中。',
          zhTW: '前往「模型廣場」查看本站目前開放的 Claude 模型準確名稱，並將其填入 settings.json 的 ANTHROPIC_MODEL 及對應預設模型欄位中。',
        },
      },
    ],
  },

  'client-codex': {
    id: 'client-codex',
    titleKey: 'Codex',
    badge: {
      en: 'OpenAI Responses Protocol',
      zhCN: 'OpenAI Responses 协议',
      zhTW: 'OpenAI Responses 協定',
    },
    subtitle: {
      en: 'Configure OpenAI Codex CLI and Codex Desktop App using ~/.codex/config.toml and ~/.codex/auth.json.',
      zhCN: '通过 ~/.codex/config.toml 与 ~/.codex/auth.json 配置 Codex CLI 命令行和桌面端应用，经由 Responses 协议无缝接入本平台。',
      zhTW: '透過 ~/.codex/config.toml 與 ~/.codex/auth.json 設定 Codex CLI 命令列和桌面端應用，經由 Responses 協定無縫接入本平台。',
    },
    endpointValue: (baseUrl) => `${baseUrl}/v1`,
    endpointNote: {
      en: 'Codex base_url MUST end with /v1 and use wire_api = "responses".',
      zhCN: 'Codex 的 base_url 必须包含 /v1 后缀，且 wire_api 需设置为 "responses"。',
      zhTW: 'Codex 的 base_url 必須包含 /v1 後綴，且 wire_api 需設為 "responses"。',
    },
    prerequisites: [
      {
        en: 'Create an API key (sk-...) in Console → API Keys with access to Responses-capable models (e.g., gpt-5.4, gpt-5.3-codex, o4-mini).',
        zhCN: '在“控制台 → API 密钥”创建令牌（sk-...），并确认分组内包含支持 Responses 协议的模型（如 gpt-5.4、gpt-5.3-codex、o4-mini）。',
        zhTW: '在「控制台 → API 金鑰」建立權杖（sk-...），並確認分組內包含支援 Responses 協定的模型（如 gpt-5.4、gpt-5.3-codex、o4-mini）。',
      },
      {
        en: 'Place top-level keys (model and model_provider) ABOVE any [model_providers.*] section in config.toml.',
        zhCN: '在 config.toml 中，顶层的 model 与 model_provider 必须写在任何 [model_providers.*] 分节之前。',
        zhTW: '在 config.toml 中，頂層的 model 與 model_provider 必須寫在任何 [model_providers.*] 分節之前。',
      },
    ],
    callout: {
      tone: 'warning',
      title: {
        en: 'Important TOML Ordering & Protocol Requirement',
        zhCN: '重要：TOML 顺序与协议要求',
        zhTW: '重要：TOML 順序與協定要求',
      },
      body: {
        en: 'Modern Codex requires wire_api = "responses" and base_url ending with /v1. If model or model_provider is placed below [model_providers.*], TOML treats them as nested keys and Codex will ignore them.',
        zhCN: '新版 Codex 仅支持 wire_api = "responses"，且 base_url 必须以 /v1 结尾；若把 model 或 model_provider 写在 [model_providers.*] 下方，TOML 解析会将其归入子表导致配置不生效。',
        zhTW: '新版 Codex 僅支援 wire_api = "responses"，且 base_url 必須以 /v1 結尾；若把 model 或 model_provider 寫在 [model_providers.*] 下方，TOML 解析會將其歸入子表導致設定不生效。',
      },
    },
    tabs: [
      {
        id: 'codex-cli',
        label: {
          en: 'CLI (Terminal)',
          zhCN: 'CLI 命令行',
          zhTW: 'CLI 命令列',
        },
        summary: {
          en: 'Install Codex CLI, configure ~/.codex/config.toml, and supply your API key via environment variable or auth.json.',
          zhCN: '安装 Codex CLI 后编写 ~/.codex/config.toml，并通过环境变量或 auth.json 提供 API 密钥。',
          zhTW: '安裝 Codex CLI 後撰寫 ~/.codex/config.toml，並透過環境變數或 auth.json 提供 API 金鑰。',
        },
        steps: [
          {
            id: 'codex-cli-install',
            title: {
              en: '1. Install Codex CLI',
              zhCN: '1. 安装 Codex CLI',
              zhTW: '1. 安裝 Codex CLI',
            },
            description: {
              en: 'Install globally via npm or Homebrew.',
              zhCN: '通过 npm 或 Homebrew 安装 Codex CLI。',
              zhTW: '透過 npm 或 Homebrew 安裝 Codex CLI。',
            },
            shellTabs: {
              id: 'codex-install-shell',
              unix: {
                id: 'codex-install-unix',
                title: {
                  en: 'macOS / Linux',
                  zhCN: 'macOS / Linux',
                  zhTW: 'macOS / Linux',
                },
                language: 'bash',
                code: () => `# Install via npm
npm install -g @openai/codex

# Or install via Homebrew on macOS
brew install --cask codex`,
              },
              windows: {
                id: 'codex-install-win',
                title: {
                  en: 'Windows (PowerShell)',
                  zhCN: 'Windows（PowerShell）',
                  zhTW: 'Windows（PowerShell）',
                },
                language: 'powershell',
                code: () => `npm install -g @openai/codex`,
              },
            },
          },
          {
            id: 'codex-cli-config',
            title: {
              en: '2. Create ~/.codex/config.toml',
              zhCN: '2. 配置 ~/.codex/config.toml',
              zhTW: '2. 設定 ~/.codex/config.toml',
            },
            description: {
              en: 'Create ~/.codex/config.toml (Windows: %USERPROFILE%\\.codex\\config.toml) with your custom provider definition.',
              zhCN: '创建或编辑 ~/.codex/config.toml（Windows 为 %USERPROFILE%\\.codex\\config.toml），添加自定义 Provider 配置。',
              zhTW: '建立或編輯 ~/.codex/config.toml（Windows 為 %USERPROFILE%\\.codex\\config.toml），新增自訂 Provider 設定。',
            },
            snippets: [
              {
                id: 'codex-config-toml',
                title: {
                  en: '~/.codex/config.toml',
                  zhCN: '~/.codex/config.toml',
                  zhTW: '~/.codex/config.toml',
                },
                filename: 'config.toml',
                language: 'toml',
                code: (
                  baseUrl
                ) => `# Top-level settings MUST stay above [model_providers.*]
model = "gpt-5.4"
model_provider = "gateway"

[model_providers.gateway]
name = "AI Gateway"
base_url = "${baseUrl}/v1"
wire_api = "responses"
env_key = "OPENAI_API_KEY"
requires_openai_auth = false`,
              },
            ],
          },
          {
            id: 'codex-cli-key',
            title: {
              en: '3. Export Your API Key & Run Codex',
              zhCN: '3. 设置 API 密钥并启动 Codex',
              zhTW: '3. 設定 API 金鑰並啟動 Codex',
            },
            description: {
              en: 'Export the environment variable matching env_key (or store it in ~/.codex/auth.json), then launch codex inside your repository.',
              zhCN: '导出与 env_key 同名的环境变量（或写入 ~/.codex/auth.json），随后在项目目录下执行 codex 启动。',
              zhTW: '匯出與 env_key 同名的環境變數（或寫入 ~/.codex/auth.json），隨後在專案目錄下執行 codex 啟動。',
            },
            shellTabs: {
              id: 'codex-key-shell',
              unix: {
                id: 'codex-key-unix',
                title: {
                  en: 'macOS / Linux (zsh / bash)',
                  zhCN: 'macOS / Linux (zsh / bash)',
                  zhTW: 'macOS / Linux (zsh / bash)',
                },
                language: 'bash',
                code: () => `export OPENAI_API_KEY="sk-your-api-key"
cd /path/to/your-project
codex`,
              },
              windows: {
                id: 'codex-key-win',
                title: {
                  en: 'Windows (PowerShell)',
                  zhCN: 'Windows（PowerShell）',
                  zhTW: 'Windows（PowerShell）',
                },
                language: 'powershell',
                code: () => `$env:OPENAI_API_KEY="sk-your-api-key"
cd C:\\path\\to\\your-project
codex`,
              },
            },
          },
        ],
      },
      {
        id: 'codex-desktop',
        label: {
          en: 'Desktop App',
          zhCN: '桌面端（Desktop App）',
          zhTW: '桌面端（Desktop App）',
        },
        summary: {
          en: 'Configure both ~/.codex/config.toml and ~/.codex/auth.json so the Codex Desktop App authenticates with your API key automatically.',
          zhCN: '同时配置 ~/.codex/config.toml 与 ~/.codex/auth.json，让 Codex 桌面端无需依赖终端环境变量即可直接使用 API 密钥鉴权。',
          zhTW: '同時設定 ~/.codex/config.toml 與 ~/.codex/auth.json，讓 Codex 桌面端無需依賴終端環境變數即可直接使用 API 金鑰驗證。',
        },
        callout: {
          tone: 'info',
          title: {
            en: 'Desktop App Credentials Need auth.json',
            zhCN: '桌面端推荐使用 ~/.codex/auth.json 保存密钥',
            zhTW: '桌面端推薦使用 ~/.codex/auth.json 儲存金鑰',
          },
          body: {
            en: 'When launched from the macOS Dock or Windows Start Menu, Codex Desktop does not inherit shell variables from ~/.zshrc. Storing your key in ~/.codex/auth.json ensures both Desktop and CLI work consistently.',
            zhCN: '从图形界面直接启动的 Codex 桌面端不会读取 ~/.zshrc 中的 export 变量。将密钥写入 ~/.codex/auth.json 可保证桌面端与 CLI 同时稳定读取。',
            zhTW: '從圖形介面直接啟動的 Codex 桌面端不會讀取 ~/.zshrc 中的 export 變數。將金鑰寫入 ~/.codex/auth.json 可保證桌面端與 CLI 同時穩定讀取。',
          },
        },
        steps: [
          {
            id: 'codex-desk-quit',
            title: {
              en: '1. Install & Quit Codex Desktop Before Editing',
              zhCN: '1. 安装并在修改配置前完全退出 Codex 桌面端',
              zhTW: '1. 安裝並在修改設定前完全退出 Codex 桌面端',
            },
            description: {
              en: 'Install Codex Desktop on macOS or Windows. Fully quit the app (Cmd + Q on macOS) before modifying files inside ~/.codex/.',
              zhCN: '下载安装 Codex 桌面端应用；修改 ~/.codex/ 下的配置文件前请先彻底退出应用（macOS 按 Cmd + Q）。',
              zhTW: '下載安裝 Codex 桌面端應用；修改 ~/.codex/ 下的設定檔前請先徹底退出應用（macOS 按 Cmd + Q）。',
            },
          },
          {
            id: 'codex-desk-auth',
            title: {
              en: '2. Create ~/.codex/auth.json',
              zhCN: '2. 创建 ~/.codex/auth.json',
              zhTW: '2. 建立 ~/.codex/auth.json',
            },
            description: {
              en: 'Save your API key in ~/.codex/auth.json (Windows: %USERPROFILE%\\.codex\\auth.json) so Codex uses API-key mode instead of browser OAuth.',
              zhCN: '在 ~/.codex/auth.json（Windows 为 %USERPROFILE%\\.codex\\auth.json）写入以下内容，以 API 密钥模式认证。',
              zhTW: '在 ~/.codex/auth.json（Windows 為 %USERPROFILE%\\.codex\\auth.json）寫入以下內容，以 API 金鑰模式認證。',
            },
            snippets: [
              {
                id: 'codex-auth-json',
                title: {
                  en: '~/.codex/auth.json',
                  zhCN: '~/.codex/auth.json',
                  zhTW: '~/.codex/auth.json',
                },
                filename: 'auth.json',
                language: 'json',
                code: () => `{
  "auth_mode": "apikey",
  "OPENAI_API_KEY": "sk-your-api-key"
}`,
              },
            ],
          },
          {
            id: 'codex-desk-toml',
            title: {
              en: '3. Save ~/.codex/config.toml & Relaunch',
              zhCN: '3. 写入 ~/.codex/config.toml 并重新启动',
              zhTW: '3. 寫入 ~/.codex/config.toml 並重新啟動',
            },
            description: {
              en: 'Save the config.toml file below (or import in one click via CC Switch from Console → API Keys), then reopen Codex Desktop and run a test prompt.',
              zhCN: '写入下方的 config.toml 配置（也可在“控制台 → API 密钥”通过 CC Switch 一键导入），重新启动 Codex 桌面端即可开始使用。',
              zhTW: '寫入下方的 config.toml 設定（也可在「控制台 → API 金鑰」透過 CC Switch 一鍵匯入），重新啟動 Codex 桌面端即可開始使用。',
            },
            snippets: [
              {
                id: 'codex-desk-config-toml',
                title: {
                  en: '~/.codex/config.toml',
                  zhCN: '~/.codex/config.toml',
                  zhTW: '~/.codex/config.toml',
                },
                filename: 'config.toml',
                language: 'toml',
                code: (baseUrl) => `model = "gpt-5.4"
model_provider = "gateway"

[model_providers.gateway]
name = "AI Gateway"
base_url = "${baseUrl}/v1"
wire_api = "responses"
env_key = "OPENAI_API_KEY"
requires_openai_auth = false`,
              },
            ],
          },
        ],
      },
    ],
    usageTips: [
      {
        id: 'codex-tip-status',
        command: '/status',
        description: {
          en: 'Verify the active provider, model, approval mode, and token usage.',
          zhCN: '检查当前生效的 Provider、模型、审批模式与 Token 消耗。',
          zhTW: '檢查目前生效的 Provider、模型、審批模式與 Token 消耗。',
        },
      },
      {
        id: 'codex-tip-model',
        command: '/model',
        description: {
          en: 'Change the active model or adjust reasoning effort on the fly.',
          zhCN: '在会话中切换模型或调整推理思考深度（Reasoning Effort）。',
          zhTW: '在工作階段中切換模型或調整推理思考深度（Reasoning Effort）。',
        },
      },
      {
        id: 'codex-tip-exec',
        command: 'codex exec "Explain this repository structure"',
        description: {
          en: 'Run a non-interactive one-shot task from scripts or CI pipelines.',
          zhCN: '以非交互模式执行单次代码分析或自动化任务。',
          zhTW: '以非互動模式執行單次程式碼分析或自動化任務。',
        },
      },
    ],
    troubleshooting: [
      {
        id: 'codex-faq-provider',
        question: {
          en: 'Codex still tries to connect to api.openai.com',
          zhCN: '配置后 Codex 依然请求官方 api.openai.com？',
          zhTW: '設定後 Codex 依然請求官方 api.openai.com？',
        },
        answer: {
          en: 'Make sure model_provider = "gateway" appears at the very top of ~/.codex/config.toml before [model_providers.gateway], and that the provider name matches the table header exactly.',
          zhCN: '请确认 model_provider = "gateway" 位于 ~/.codex/config.toml 文件最顶部（在 [model_providers.gateway] 之前），且名称与分节后缀完全一致。',
          zhTW: '請確認 model_provider = "gateway" 位於 ~/.codex/config.toml 檔案最頂部（在 [model_providers.gateway] 之前），且名稱與分節後綴完全一致。',
        },
      },
      {
        id: 'codex-faq-desktop-key',
        question: {
          en: 'Codex Desktop reports missing API key even though CLI works',
          zhCN: 'CLI 正常但 Codex 桌面端提示缺少 API Key？',
          zhTW: 'CLI 正常但 Codex 桌面端提示缺少 API Key？',
        },
        answer: {
          en: 'Desktop apps do not load ~/.zshrc. Put your key into ~/.codex/auth.json with auth_mode = "apikey", fully quit Codex Desktop (Cmd + Q), and relaunch.',
          zhCN: '图形桌面应用不会加载 ~/.zshrc。请将密钥写入 ~/.codex/auth.json，彻底退出桌面端后重新打开。',
          zhTW: '圖形桌面應用不會載入 ~/.zshrc。請將金鑰寫入 ~/.codex/auth.json，徹底退出桌面端後重新開啟。',
        },
      },
      {
        id: 'codex-faq-404',
        question: {
          en: 'Requests return 404 or unsupported wire API error',
          zhCN: '请求返回 404 或提示不支持的 wire_api？',
          zhTW: '請求回傳 404 或提示不支援的 wire_api？',
        },
        answer: {
          en: 'Ensure base_url ends with /v1 (no trailing slash after /v1) and wire_api is set to "responses".',
          zhCN: '请确认 base_url 以 /v1 结尾（不要多加尾部斜杠），且 wire_api = "responses"。',
          zhTW: '請確認 base_url 以 /v1 結尾（不要多加尾部斜線），且 wire_api = "responses"。',
        },
      },
    ],
  },

  'client-opencode': {
    id: 'client-opencode',
    titleKey: 'OpenCode',
    badge: {
      en: 'OpenAI & Anthropic Compatible',
      zhCN: '兼容 OpenAI / Anthropic 协议',
      zhTW: '相容 OpenAI / Anthropic 協定',
    },
    subtitle: {
      en: 'Configure OpenCode (terminal TUI and Desktop) with a custom provider in opencode.json to use any model from your account.',
      zhCN: '通过 opencode.json 在 OpenCode 中添加自定义 Provider，即可在终端 TUI 或桌面端自由切换平台上的任意模型。',
      zhTW: '透過 opencode.json 在 OpenCode 中新增自訂 Provider，即可在終端 TUI 或桌面端自由切換平台上的任意模型。',
    },
    endpointValue: (baseUrl) => `${baseUrl}/v1`,
    endpointNote: {
      en: 'Use {baseUrl}/v1 with @ai-sdk/openai-compatible (or @ai-sdk/anthropic for native Claude models).',
      zhCN: 'OpenAI 兼容模式填写带 /v1 的地址；使用 Anthropic 原生适配器时也需按对应适配器要求填写。',
      zhTW: 'OpenAI 相容模式填寫帶 /v1 的位址；使用 Anthropic 原生適配器時亦依對應適配器要求填寫。',
    },
    prerequisites: [
      {
        en: 'Create an API key (sk-...) in Console → API Keys and check the exact model IDs you plan to use in Model Square.',
        zhCN: '在“控制台 → API 密钥”创建令牌（sk-...），并在“模型广场”确认要接入的模型准确 ID。',
        zhTW: '在「控制台 → API 金鑰」建立權杖（sk-...），並在「模型廣場」確認要接入的模型準確 ID。',
      },
      {
        en: 'OpenCode loads global settings from ~/.config/opencode/opencode.json or per-project settings from ./opencode.json.',
        zhCN: 'OpenCode 支持全局配置（~/.config/opencode/opencode.json）或项目根目录配置（./opencode.json）。',
        zhTW: 'OpenCode 支援全域設定（~/.config/opencode/opencode.json）或專案根目錄設定（./opencode.json）。',
      },
    ],
    tabs: [
      {
        id: 'opencode-openai',
        label: {
          en: 'OpenAI Compatible (Universal)',
          zhCN: 'OpenAI 兼容配置（通用推荐）',
          zhTW: 'OpenAI 相容設定（通用推薦）',
        },
        summary: {
          en: 'Works with GPT, DeepSeek, Gemini, Claude, and all other OpenAI-compatible chat models available on your account.',
          zhCN: '一套配置即可调用账号下所有支持 OpenAI 兼容协议的模型（GPT、DeepSeek、Claude、Gemini 等）。',
          zhTW: '一套設定即可呼叫帳號下所有支援 OpenAI 相容協定的模型（GPT、DeepSeek、Claude、Gemini 等）。',
        },
        steps: [
          {
            id: 'oc-install',
            title: {
              en: '1. Install OpenCode',
              zhCN: '1. 安装 OpenCode',
              zhTW: '1. 安裝 OpenCode',
            },
            description: {
              en: 'Install OpenCode CLI via curl, npm, or Homebrew.',
              zhCN: '通过安装脚本、npm 或 Homebrew 安装 OpenCode。',
              zhTW: '透過安裝腳本、npm 或 Homebrew 安裝 OpenCode。',
            },
            shellTabs: {
              id: 'oc-install-shell',
              unix: {
                id: 'oc-install-unix',
                title: {
                  en: 'macOS / Linux',
                  zhCN: 'macOS / Linux',
                  zhTW: 'macOS / Linux',
                },
                language: 'bash',
                code: () => `# Official installer
curl -fsSL https://opencode.ai/install | bash

# Or via npm / Homebrew
npm install -g opencode-ai
# brew install anomalyco/tap/opencode`,
              },
              windows: {
                id: 'oc-install-win',
                title: {
                  en: 'Windows (PowerShell)',
                  zhCN: 'Windows（PowerShell）',
                  zhTW: 'Windows（PowerShell）',
                },
                language: 'powershell',
                code: () => `npm install -g opencode-ai`,
              },
            },
          },
          {
            id: 'oc-config-json',
            title: {
              en: '2. Configure ~/.config/opencode/opencode.json',
              zhCN: '2. 编辑 ~/.config/opencode/opencode.json',
              zhTW: '2. 編輯 ~/.config/opencode/opencode.json',
            },
            description: {
              en: 'Add a custom provider using @ai-sdk/openai-compatible and declare the models you want available in the /models picker.',
              zhCN: '创建或编辑 ~/.config/opencode/opencode.json（Windows 为 %USERPROFILE%\\.config\\opencode\\opencode.json），使用 @ai-sdk/openai-compatible 声明接入地址与模型列表。',
              zhTW: '建立或編輯 ~/.config/opencode/opencode.json（Windows 為 %USERPROFILE%\\.config\\opencode\\opencode.json），使用 @ai-sdk/openai-compatible 宣告接入位址與模型清單。',
            },
            snippets: [
              {
                id: 'oc-openai-json',
                title: {
                  en: '~/.config/opencode/opencode.json',
                  zhCN: '~/.config/opencode/opencode.json',
                  zhTW: '~/.config/opencode/opencode.json',
                },
                filename: 'opencode.json',
                language: 'json',
                code: (baseUrl) => `{
  "$schema": "https://opencode.ai/config.json",
  "model": "gateway/gpt-5.4",
  "provider": {
    "gateway": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "AI Gateway",
      "options": {
        "baseURL": "${baseUrl}/v1",
        "apiKey": "{env:GATEWAY_API_KEY}"
      },
      "models": {
        "gpt-5.4": {
          "name": "GPT-5.4",
          "limit": {
            "context": 200000,
            "output": 16384
          }
        },
        "claude-sonnet-4-6": {
          "name": "Claude Sonnet 4.6",
          "limit": {
            "context": 200000,
            "output": 16384
          }
        },
        "deepseek-chat": {
          "name": "DeepSeek Chat",
          "limit": {
            "context": 128000,
            "output": 8192
          }
        }
      }
    }
  }
}`,
              },
            ],
          },
          {
            id: 'oc-env-launch',
            title: {
              en: '3. Set Your API Key & Launch OpenCode',
              zhCN: '3. 配置环境变量并启动 OpenCode',
              zhTW: '3. 設定環境變數並啟動 OpenCode',
            },
            description: {
              en: 'Export GATEWAY_API_KEY (matching {env:GATEWAY_API_KEY} in opencode.json), then run opencode in your workspace.',
              zhCN: '设置与配置中 {env:GATEWAY_API_KEY} 对应的环境变量，随后在项目目录运行 opencode。',
              zhTW: '設定與設定檔中 {env:GATEWAY_API_KEY} 對應的環境變數，隨後在專案目錄執行 opencode。',
            },
            shellTabs: {
              id: 'oc-env-shell',
              unix: {
                id: 'oc-env-unix',
                title: {
                  en: 'macOS / Linux (zsh / bash)',
                  zhCN: 'macOS / Linux (zsh / bash)',
                  zhTW: 'macOS / Linux (zsh / bash)',
                },
                language: 'bash',
                code: () => `export GATEWAY_API_KEY="sk-your-api-key"
cd /path/to/your-project
opencode`,
              },
              windows: {
                id: 'oc-env-win',
                title: {
                  en: 'Windows (PowerShell)',
                  zhCN: 'Windows（PowerShell）',
                  zhTW: 'Windows（PowerShell）',
                },
                language: 'powershell',
                code: () => `$env:GATEWAY_API_KEY="sk-your-api-key"
cd C:\\path\\to\\your-project
opencode`,
              },
            },
          },
        ],
      },
      {
        id: 'opencode-anthropic',
        label: {
          en: 'Anthropic Native (Claude)',
          zhCN: 'Anthropic 原生配置（Claude）',
          zhTW: 'Anthropic 原生設定（Claude）',
        },
        summary: {
          en: 'Use @ai-sdk/anthropic when you want native Anthropic Messages features such as Claude prompt caching and extended thinking.',
          zhCN: '如需使用 Claude 原生缓存、思考模式等完整特性，可通过 @ai-sdk/anthropic 直接对接 /v1/messages。',
          zhTW: '如需使用 Claude 原生快取、思考模式等完整特性，可透過 @ai-sdk/anthropic 直接對接 /v1/messages。',
        },
        steps: [
          {
            id: 'oc-claude-json',
            title: {
              en: 'Configure Anthropic Provider in opencode.json',
              zhCN: '在 opencode.json 中配置 Anthropic Provider',
              zhTW: '在 opencode.json 中設定 Anthropic Provider',
            },
            description: {
              en: 'Use @ai-sdk/anthropic with baseURL set to {baseUrl}/v1 (the Vercel AI SDK Anthropic adapter appends /messages to baseURL).',
              zhCN: '使用 @ai-sdk/anthropic 适配器时，baseURL 需设为 {baseUrl}/v1（该适配器会在 baseURL 后拼接 /messages）。',
              zhTW: '使用 @ai-sdk/anthropic 適配器時，baseURL 需設為 {baseUrl}/v1（該適配器會在 baseURL 後拼接 /messages）。',
            },
            snippets: [
              {
                id: 'oc-anthropic-snippet',
                title: {
                  en: '~/.config/opencode/opencode.json',
                  zhCN: '~/.config/opencode/opencode.json',
                  zhTW: '~/.config/opencode/opencode.json',
                },
                filename: 'opencode.json',
                language: 'json',
                code: (baseUrl) => `{
  "$schema": "https://opencode.ai/config.json",
  "model": "claude-gateway/claude-sonnet-4-6",
  "provider": {
    "claude-gateway": {
      "npm": "@ai-sdk/anthropic",
      "name": "Claude Gateway",
      "options": {
        "baseURL": "${baseUrl}/v1",
        "apiKey": "{env:GATEWAY_API_KEY}"
      },
      "models": {
        "claude-sonnet-4-6": {
          "name": "Claude Sonnet 4.6",
          "limit": {
            "context": 200000,
            "output": 16384
          }
        },
        "claude-opus-4-6": {
          "name": "Claude Opus 4.6",
          "limit": {
            "context": 200000,
            "output": 16384
          }
        }
      }
    }
  }
}`,
              },
            ],
          },
        ],
      },
    ],
    usageTips: [
      {
        id: 'oc-tip-models',
        command: '/models',
        description: {
          en: 'Open the interactive model picker and switch between any configured models.',
          zhCN: '打开交互式模型选择器，随时切换已配置的模型。',
          zhTW: '開啟互動式模型選擇器，隨時切換已設定的模型。',
        },
      },
      {
        id: 'oc-tip-tab',
        command: 'Tab',
        description: {
          en: 'Toggle between Build mode (edits files) and Plan mode (read-only analysis).',
          zhCN: '按 Tab 键在 Build（编写修改）与 Plan（只读规划）模式之间切换。',
          zhTW: '按 Tab 鍵在 Build（撰寫修改）與 Plan（唯讀規劃）模式之間切換。',
        },
      },
      {
        id: 'oc-tip-connect',
        command: '/connect',
        description: {
          en: 'Manage stored provider credentials directly inside the OpenCode TUI.',
          zhCN: '在 OpenCode 终端界面中直接管理 Provider 凭据。',
          zhTW: '在 OpenCode 終端介面中直接管理 Provider 憑證。',
        },
      },
    ],
    troubleshooting: [
      {
        id: 'oc-faq-model-missing',
        question: {
          en: 'My custom model does not appear in /models',
          zhCN: '自定义模型没有出现在 /models 列表中？',
          zhTW: '自訂模型沒有出現在 /models 清單中？',
        },
        answer: {
          en: 'Verify opencode.json is valid JSON (no trailing commas), check that every model key under provider.<id>.models matches an enabled model ID in Model Square, and restart OpenCode.',
          zhCN: '请检查 opencode.json 语法是否合法（避免多余逗号），确认 models 下的键名与“模型广场”中的模型 ID 一致，保存后重新启动 OpenCode。',
          zhTW: '請檢查 opencode.json 語法是否合法（避免多餘逗號），確認 models 下的鍵名與「模型廣場」中的模型 ID 一致，儲存後重新啟動 OpenCode。',
        },
      },
      {
        id: 'oc-faq-env',
        question: {
          en: 'Environment variable {env:GATEWAY_API_KEY} is not resolved',
          zhCN: '提示 API Key 为空或 {env:GATEWAY_API_KEY} 未生效？',
          zhTW: '提示 API Key 為空或 {env:GATEWAY_API_KEY} 未生效？',
        },
        answer: {
          en: 'Make sure GATEWAY_API_KEY is exported in the same shell session (or added to ~/.zshrc and reloaded with source ~/.zshrc). For GUI/Desktop launches, you can also configure the key directly via /connect or opencode auth login.',
          zhCN: '请确保当前终端已 export GATEWAY_API_KEY（或写入 ~/.zshrc 后执行 source ~/.zshrc）。如通过桌面端启动，可在界面中使用 /connect 或命令行执行 opencode auth login 保存凭据。',
          zhTW: '請確保目前終端已 export GATEWAY_API_KEY（或寫入 ~/.zshrc 後執行 source ~/.zshrc）。如透過桌面端啟動，可在介面中使用 /connect 或命令列執行 opencode auth login 儲存憑證。',
        },
      },
    ],
  },

  'client-cc-switch': {
    id: 'client-cc-switch',
    titleKey: 'CC Switch',
    badge: {
      en: 'Multi-CLI Provider Manager',
      zhCN: '多 CLI 供应商切换工具',
      zhTW: '多 CLI 供應商切換工具',
    },
    subtitle: {
      en: 'Use CC Switch to import your API key in one click and seamlessly switch providers, MCP servers, and system prompts across Claude Code, Codex, and Gemini CLI.',
      zhCN: '通过 CC Switch 一键导入平台 API 密钥，图形化管理并热切换 Claude Code、Codex 与 Gemini CLI 的接口配置、MCP 服务与系统提示词。',
      zhTW: '透過 CC Switch 一鍵匯入平台 API 金鑰，圖形化管理並熱切換 Claude Code、Codex 與 Gemini CLI 的介面設定、MCP 服務與系統提示詞。',
    },
    endpointValue: (baseUrl) => baseUrl,
    endpointNote: {
      en: 'Use the root URL for Claude Code & Gemini CLI, and append /v1 for Codex. Console one-click import fills the exact endpoint automatically.',
      zhCN: 'Claude Code 与 Gemini CLI 使用不带 /v1 的根地址，Codex 使用带 /v1 的地址；从控制台一键导入时系统会自动匹配正确格式。',
      zhTW: 'Claude Code 與 Gemini CLI 使用不帶 /v1 的根位址，Codex 使用帶 /v1 的位址；從控制台一鍵匯入時系統會自動匹配正確格式。',
    },
    prerequisites: [
      {
        en: 'Install CC Switch on macOS, Windows, or Linux (from ccswitch.io or Homebrew).',
        zhCN: '在 macOS、Windows 或 Linux 上安装 CC Switch 桌面客户端（可从 ccswitch.io 下载或通过 Homebrew 安装）。',
        zhTW: '在 macOS、Windows 或 Linux 上安裝 CC Switch 桌面用戶端（可從 ccswitch.io 下載或透過 Homebrew 安裝）。',
      },
      {
        en: 'Create an API key (sk-...) in Console → API Keys with access to the models you plan to use.',
        zhCN: '在“控制台 → API 密钥”创建一枚可用令牌（sk-...），并确认分组包含所需模型。',
        zhTW: '在「控制台 → API 金鑰」建立一枚可用權杖（sk-...），並確認分組包含所需模型。',
      },
    ],
    callout: {
      tone: 'tip',
      title: {
        en: 'Built-in One-Click Import in Console',
        zhCN: '支持从控制台“API 密钥”页面一键导入',
        zhTW: '支援從控制台「API 金鑰」頁面一鍵匯入',
      },
      body: {
        en: 'Open Console → API Keys, click the row action menu on any key, and select CC Switch to launch the ccswitch:// deep link with your endpoint, API key, and model mappings prefilled.',
        zhCN: '在“控制台 → API 密钥”任意令牌的操作菜单中点击“CC Switch”，选择目标应用（Claude / Codex / Gemini）与模型后即可直接唤起客户端完成导入，无需手动编辑本地配置文件。',
        zhTW: '在「控制台 → API 金鑰」任意權杖的操作選單中點擊「CC Switch」，選擇目標應用（Claude / Codex / Gemini）與模型後即可直接喚起用戶端完成匯入，無需手動編輯本機設定檔。',
      },
    },
    tabs: [
      {
        id: 'cc-switch-one-click',
        label: {
          en: 'One-Click Import (Recommended)',
          zhCN: '控制台一键导入（推荐）',
          zhTW: '控制台一鍵匯入（推薦）',
        },
        summary: {
          en: 'Import provider profiles directly from Console → API Keys via the ccswitch:// protocol.',
          zhCN: '从控制台通过 ccswitch:// 协议直接将密钥与模型配置导入 CC Switch，并自动写入对应 CLI 配置。',
          zhTW: '從控制台透過 ccswitch:// 協定直接將金鑰與模型設定匯入 CC Switch，並自動寫入對應 CLI 設定。',
        },
        steps: [
          {
            id: 'cc-switch-install',
            title: {
              en: '1. Install & Launch CC Switch Once',
              zhCN: '1. 安装并首次启动 CC Switch',
              zhTW: '1. 安裝並首次啟動 CC Switch',
            },
            description: {
              en: 'Download the installer from ccswitch.io (or install via Homebrew on macOS) and launch the app at least once so your OS registers the ccswitch:// link handler.',
              zhCN: '前往 ccswitch.io 下载对应系统安装包（macOS 亦可使用 Homebrew），安装后先启动一次以注册系统的 ccswitch:// 协议关联。',
              zhTW: '前往 ccswitch.io 下載對應系統安裝包（macOS 亦可使用 Homebrew），安裝後先啟動一次以註冊系統的 ccswitch:// 協定關聯。',
            },
            shellTabs: {
              id: 'cc-switch-install-shell',
              unix: {
                id: 'cc-switch-install-unix',
                title: {
                  en: 'macOS (Homebrew)',
                  zhCN: 'macOS（Homebrew）',
                  zhTW: 'macOS（Homebrew）',
                },
                language: 'bash',
                code: () => `# Install CC Switch desktop app on macOS
brew install --cask cc-switch`,
              },
              windows: {
                id: 'cc-switch-install-win',
                title: {
                  en: 'Windows / Linux',
                  zhCN: 'Windows / Linux',
                  zhTW: 'Windows / Linux',
                },
                language: 'plaintext',
                code: () => `# Download the latest desktop installer (.exe / .msi / .AppImage / .deb)
# from https://ccswitch.io and launch CC Switch once to register ccswitch://`,
              },
            },
          },
          {
            id: 'cc-switch-console-import',
            title: {
              en: '2. Import from Console → API Keys',
              zhCN: '2. 在控制台“API 密钥”页发起一键导入',
              zhTW: '2. 在控制台「API 金鑰」頁發起一鍵匯入',
            },
            description: {
              en: 'Go to Console → API Keys, open the actions menu on a token, and click CC Switch. Pick Claude, Codex, or Gemini, select your primary model (plus optional Haiku/Sonnet/Opus aliases for Claude), and click Open CC Switch.',
              zhCN: '前往“控制台 → API 密钥”，点击目标令牌右侧操作菜单中的“CC Switch”；在弹窗中选择应用类型（Claude / Codex / Gemini）与主模型（Claude 支持同时配置 Haiku/Sonnet/Opus 模型），点击“打开 CC Switch”。',
              zhTW: '前往「控制台 → API 金鑰」，點擊目標權杖右側操作選單中的「CC Switch」；在彈窗中選擇應用類型（Claude / Codex / Gemini）與主模型（Claude 支援同時設定 Haiku/Sonnet/Opus 模型），點擊「開啟 CC Switch」。',
            },
          },
          {
            id: 'cc-switch-activate',
            title: {
              en: '3. Confirm, Activate & Test in Terminal',
              zhCN: '3. 确认启用并在终端验证',
              zhTW: '3. 確認啟用並在終端驗證',
            },
            description: {
              en: 'Confirm the imported profile inside CC Switch and ensure it is toggled Active. Open a new terminal window and run claude, codex, or gemini to verify requests route through your account.',
              zhCN: '在 CC Switch 中确认保存并启用刚导入的供应商配置，重新打开终端执行 claude、codex 或 gemini，并在“控制台 → 使用日志”确认调用记录。',
              zhTW: '在 CC Switch 中確認儲存並啟用剛匯入的供應商設定，重新開啟終端執行 claude、codex 或 gemini，並在「控制台 → 使用日誌」確認呼叫紀錄。',
            },
          },
        ],
      },
      {
        id: 'cc-switch-manual',
        label: {
          en: 'Manual Setup',
          zhCN: '手动添加供应商',
          zhTW: '手動新增供應商',
        },
        summary: {
          en: 'Add a custom provider manually inside CC Switch if your browser blocks custom protocol links or you prefer full manual control.',
          zhCN: '若浏览器受限无法拉起 ccswitch:// 链接，或希望自定义更多参数，可在 CC Switch 内手动添加供应商配置。',
          zhTW: '若瀏覽器受限無法喚起 ccswitch:// 連結，或希望自訂更多參數，可在 CC Switch 內手動新增供應商設定。',
        },
        steps: [
          {
            id: 'cc-switch-manual-add',
            title: {
              en: '1. Open Providers → Add Custom Provider',
              zhCN: '1. 打开 Providers → 添加自定义供应商',
              zhTW: '1. 開啟 Providers → 新增自訂供應商',
            },
            description: {
              en: 'Select the target CLI tab (Claude Code, Codex, or Gemini CLI) at the top of CC Switch, click + Add Provider, and choose Custom Configuration.',
              zhCN: '在 CC Switch 顶部切换到目标工具（Claude Code / Codex / Gemini CLI），点击“+ 添加供应商”并选择自定义配置。',
              zhTW: '在 CC Switch 頂部切換到目標工具（Claude Code / Codex / Gemini CLI），點擊「+ 新增供應商」並選擇自訂設定。',
            },
          },
          {
            id: 'cc-switch-manual-fields',
            title: {
              en: '2. Fill Endpoint URL, API Key & Models',
              zhCN: '2. 填写接口地址、API 密钥与模型',
              zhTW: '2. 填寫介面位址、API 金鑰與模型',
            },
            description: {
              en: 'Enter the endpoint corresponding to the CLI you selected, paste your sk-... API key, and set your preferred model IDs from Model Square.',
              zhCN: '按所选工具类型填入下方对应的接入地址与 sk-... 令牌，并填写在“模型广场”中启用的模型 ID。',
              zhTW: '依所選工具類型填入下方對應的接入位址與 sk-... 權杖，並填寫在「模型廣場」中啟用的模型 ID。',
            },
            snippets: [
              {
                id: 'cc-switch-endpoints-ref',
                title: {
                  en: 'Endpoint Reference by Target CLI',
                  zhCN: '各 CLI 接入地址对照',
                  zhTW: '各 CLI 接入位址對照',
                },
                language: 'plaintext',
                code: (baseUrl) => `# Claude Code (do NOT append /v1)
Endpoint: ${baseUrl}
API Key:  sk-your-api-key
Model:    claude-sonnet-4-6

# Codex (MUST include /v1)
Endpoint: ${baseUrl}/v1
API Key:  sk-your-api-key
Model:    gpt-5.4

# Gemini CLI
Endpoint: ${baseUrl}
API Key:  sk-your-api-key
Model:    gemini-2.5-pro`,
              },
            ],
          },
          {
            id: 'cc-switch-manual-enable',
            title: {
              en: '3. Save & Activate Profile',
              zhCN: '3. 保存并激活配置',
              zhTW: '3. 儲存並啟用設定',
            },
            description: {
              en: 'Click Save and Activate. CC Switch updates the active CLI configuration file automatically whenever you switch profiles.',
              zhCN: '保存后点击“启用/激活”，CC Switch 会自动将对应配置写入本地 CLI 配置文件，后续可在不同供应商之间一键热切换。',
              zhTW: '儲存後點擊「啟用」，CC Switch 會自動將對應設定寫入本機 CLI 設定檔，後續可在不同供應商之間一鍵熱切換。',
            },
          },
        ],
      },
    ],
    usageTips: [
      {
        id: 'ccswitch-tip-swap',
        command: 'Providers',
        description: {
          en: 'Keep multiple API keys or model groups ready and switch active profiles with a single click.',
          zhCN: '可同时保存多组令牌或模型分组配置，一键热切换无需反复改文件。',
          zhTW: '可同時儲存多組權杖或模型分組設定，一鍵熱切換無需反覆修改檔案。',
        },
      },
      {
        id: 'ccswitch-tip-mcp',
        command: 'MCP Sync',
        description: {
          en: 'Configure stdio / HTTP / SSE MCP servers once and sync them across Claude Code, Codex, and Gemini CLI.',
          zhCN: '在 MCP 标签页统一配置 stdio / HTTP / SSE 服务，自动同步到多个编程 CLI。',
          zhTW: '在 MCP 分頁統一設定 stdio / HTTP / SSE 服務，自動同步到多個程式設計 CLI。',
        },
      },
      {
        id: 'ccswitch-tip-prompts',
        command: 'Prompts',
        description: {
          en: 'Maintain shared global coding instructions mapped to CLAUDE.md, AGENTS.md, and GEMINI.md.',
          zhCN: '集中维护全局系统提示词，分别映射到 CLAUDE.md、AGENTS.md 与 GEMINI.md。',
          zhTW: '集中維護全域系統提示詞，分別對應到 CLAUDE.md、AGENTS.md 與 GEMINI.md。',
        },
      },
    ],
    troubleshooting: [
      {
        id: 'ccswitch-faq-protocol',
        question: {
          en: 'Clicking Open CC Switch in Console does not open the app',
          zhCN: '在控制台点击“打开 CC Switch”没有反应？',
          zhTW: '在控制台點擊「開啟 CC Switch」沒有反應？',
        },
        answer: {
          en: 'Ensure CC Switch is installed and has been launched at least once so your OS registers the ccswitch:// URL scheme. If your browser blocks custom protocols, use the Manual Setup tab instead.',
          zhCN: '请确认已安装 CC Switch 且至少手动打开过一次以注册 ccswitch:// 协议；若浏览器拦截了外部协议弹窗，请允许打开或改用“手动添加供应商”方式配置。',
          zhTW: '請確認已安裝 CC Switch 且至少手動開啟過一次以註冊 ccswitch:// 協定；若瀏覽器攔截了外部協定彈窗，請允許開啟或改用「手動新增供應商」方式設定。',
        },
      },
      {
        id: 'ccswitch-faq-not-applied',
        question: {
          en: 'CLI still sends requests to the previous provider after switching',
          zhCN: '在 CC Switch 切换后，终端 CLI 仍然走旧配置？',
          zhTW: '在 CC Switch 切換後，終端 CLI 仍然走舊設定？',
        },
        answer: {
          en: 'Verify the new provider is marked Active in CC Switch, open a fresh terminal session, and check that shell exports in ~/.zshrc or ~/.bashrc are not overriding ~/.claude/settings.json or ~/.codex/config.toml.',
          zhCN: '确认目标配置在 CC Switch 中处于已启用状态，关闭并重开终端；同时检查 ~/.zshrc 或 ~/.bashrc 中是否存在旧的 export 环境变量覆盖了本地配置文件。',
          zhTW: '確認目標設定在 CC Switch 中處於已啟用狀態，關閉並重開終端；同時檢查 ~/.zshrc 或 ~/.bashrc 中是否存在舊的 export 環境變數覆蓋了本機設定檔。',
        },
      },
    ],
  },

  'client-cherry-studio': {
    id: 'client-cherry-studio',
    titleKey: 'Cherry Studio',
    badge: {
      en: 'Cross-Platform Desktop Client',
      zhCN: '跨平台桌面 AI 客户端',
      zhTW: '跨平台桌面 AI 用戶端',
    },
    subtitle: {
      en: 'Connect Cherry Studio on macOS, Windows, or Linux for multi-model chat, knowledge bases (RAG), image generation, and prompt assistants.',
      zhCN: '在 macOS、Windows 或 Linux 上配置 Cherry Studio，接入平台全部对话、推理、向量嵌入、重排与图像模型，支持知识库与多模型对比。',
      zhTW: '在 macOS、Windows 或 Linux 上設定 Cherry Studio，接入平台全部對話、推理、向量嵌入、重排與圖像模型，支援知識庫與多模型對比。',
    },
    endpointValue: (baseUrl) => `${baseUrl}/v1`,
    endpointNote: {
      en: 'Watch the live request URL preview under API Host in Cherry Studio — ensure it ends with /v1/chat/completions (not /v1/v1/chat/completions).',
      zhCN: '在 Cherry Studio 填写 API 地址时请留意输入框下方的“预览地址”，确保最终拼接为 .../v1/chat/completions（避免出现双 /v1/v1）。',
      zhTW: '在 Cherry Studio 填寫 API 位址時請留意輸入框下方的「預覽位址」，確保最終拼接為 .../v1/chat/completions（避免出現雙 /v1/v1）。',
    },
    prerequisites: [
      {
        en: 'Download and install Cherry Studio for macOS, Windows, or Linux from cherry-ai.com.',
        zhCN: '前往 cherry-ai.com 下载并安装适用于 macOS、Windows 或 Linux 的 Cherry Studio 客户端。',
        zhTW: '前往 cherry-ai.com 下載並安裝適用於 macOS、Windows 或 Linux 的 Cherry Studio 用戶端。',
      },
      {
        en: 'Create an API key (sk-...) in Console → API Keys and verify your balance in Wallet.',
        zhCN: '在“控制台 → API 密钥”创建令牌（sk-...），并确保钱包有可用额度。',
        zhTW: '在「控制台 → API 金鑰」建立權杖（sk-...），並確保錢包有可用額度。',
      },
    ],
    callout: {
      tone: 'info',
      title: {
        en: 'Avoid Double /v1 Using Cherry Studio URL Preview',
        zhCN: '小贴士：通过预览地址避免重复拼接 /v1',
        zhTW: '小貼士：透過預覽位址避免重複拼接 /v1',
      },
      body: {
        en: 'Cherry Studio automatically appends /v1/chat/completions to OpenAI-compatible hosts unless your host already ends with /v1 (or you force an exact URL with a trailing #). Always check the gray preview path right below the API Host field.',
        zhCN: 'Cherry Studio 会根据填写的 API 地址实时展示最终请求预览路径。若填写带 /v1 后预览中出现 /v1/v1，只需去掉末尾 /v1（或在自定义完整地址末尾加 # 关闭自动拼接）即可。',
        zhTW: 'Cherry Studio 會根據填寫的 API 位址即時顯示最終請求預覽路徑。若填寫帶 /v1 後預覽中出現 /v1/v1，只需去掉末尾 /v1（或在自訂完整位址末尾加 # 關閉自動拼接）即可。',
      },
    },
    tabs: [
      {
        id: 'cherry-openai',
        label: {
          en: 'OpenAI Compatible (Recommended)',
          zhCN: 'OpenAI 兼容接入（推荐）',
          zhTW: 'OpenAI 相容接入（推薦）',
        },
        summary: {
          en: 'Add one OpenAI-compatible custom provider to access GPT, Claude, Gemini, DeepSeek, Embedding, Rerank, and Image models together.',
          zhCN: '添加一个 OpenAI 兼容自定义供应商，即可在一个入口下统一调用 GPT、Claude、Gemini、DeepSeek 以及向量/重排/图像模型。',
          zhTW: '新增一個 OpenAI 相容自訂供應商，即可在一個入口下統一呼叫 GPT、Claude、Gemini、DeepSeek 以及向量／重排／圖像模型。',
        },
        steps: [
          {
            id: 'cherry-step-add',
            title: {
              en: '1. Create a Custom Provider',
              zhCN: '1. 新建自定义模型供应商',
              zhTW: '1. 新建自訂模型供應商',
            },
            description: {
              en: 'Open Cherry Studio → Settings (bottom-left gear icon) → Model Provider → click + Add at the bottom of the list. Enter a provider name (e.g., Hexbit AI) and select OpenAI as the provider type.',
              zhCN: '打开 Cherry Studio，点击左下角“设置”图标 → “模型服务” → 点击列表底部的“+ 添加”，输入名称（如 Hexbit AI）并将供应商类型选为 OpenAI。',
              zhTW: '開啟 Cherry Studio，點擊左下角「設定」圖示 →「模型服務」→ 點擊清單底部的「+ 新增」，輸入名稱（如 Hexbit AI）並將供應商類型選為 OpenAI。',
            },
          },
          {
            id: 'cherry-step-host',
            title: {
              en: '2. Enter API Key & API Host',
              zhCN: '2. 填写 API 密钥与 API 地址',
              zhTW: '2. 填寫 API 金鑰與 API 位址',
            },
            description: {
              en: 'Paste your API key and API Host into the provider panel, then confirm the preview URL below the input reads {baseUrl}/v1/chat/completions.',
              zhCN: '在右侧配置面板依次填入 API 密钥与 API 地址，确认输入框下方预览路径正确显示为 /v1/chat/completions。',
              zhTW: '在右側設定面板依序填入 API 金鑰與 API 位址，確認輸入框下方預覽路徑正確顯示為 /v1/chat/completions。',
            },
            snippets: [
              {
                id: 'cherry-provider-fields',
                title: {
                  en: 'Cherry Studio Provider Settings',
                  zhCN: 'Cherry Studio 供应商配置参考',
                  zhTW: 'Cherry Studio 供應商設定參考',
                },
                language: 'plaintext',
                code: (baseUrl) => `Provider Type: OpenAI (OpenAI-Compatible)
Provider Name: Hexbit AI
API Key:       sk-your-api-key
API Host:      ${baseUrl}/v1
Preview URL:   ${baseUrl}/v1/chat/completions`,
              },
            ],
          },
          {
            id: 'cherry-step-models',
            title: {
              en: '3. Fetch or Add Models & Check Connection',
              zhCN: '3. 获取模型列表并检测连通性',
              zhTW: '3. 取得模型清單並檢測連通性',
            },
            description: {
              en: 'Click Manage to sync models automatically from /v1/models (or click + Add to input model IDs from Model Square manually). Click Check to verify connectivity, then turn on the provider toggle in the top-right corner.',
              zhCN: '点击“管理”自动拉取 /v1/models 列表勾选常用模型（也可点击“+ 添加”手动输入模型广场中的模型 ID）；点击“检查”测试连通性通过后，打开右上角开关启用该供应商。',
              zhTW: '點擊「管理」自動拉取 /v1/models 清單勾選常用模型（也可點擊「+ 新增」手動輸入模型廣場中的模型 ID）；點擊「檢查」測試連通性通過後，開啟右上角開關啟用該供應商。',
            },
          },
        ],
      },
      {
        id: 'cherry-native-rag',
        label: {
          en: 'Anthropic / Gemini & Knowledge Base',
          zhCN: '原生协议与知识库（RAG）配置',
          zhTW: '原生協定與知識庫（RAG）設定',
        },
        summary: {
          en: 'Configure native Anthropic / Gemini providers when you need protocol-specific capabilities, or set up Embedding and Rerank models for local Knowledge Bases.',
          zhCN: '按需配置 Anthropic / Gemini 原生供应商以使用专属能力，或配置 Embedding 与 Rerank 模型驱动本地知识库检索。',
          zhTW: '按需設定 Anthropic / Gemini 原生供應商以使用專屬能力，或設定 Embedding 與 Rerank 模型驅動本機知識庫檢索。',
        },
        steps: [
          {
            id: 'cherry-native-providers',
            title: {
              en: '1. Native Anthropic or Gemini Provider (Optional)',
              zhCN: '1. 配置 Anthropic 或 Gemini 原生供应商（可选）',
              zhTW: '1. 設定 Anthropic 或 Gemini 原生供應商（可選）',
            },
            description: {
              en: 'To use native Claude Messages or Gemini API features directly, add a provider with type Anthropic or Gemini using the base URLs below:',
              zhCN: '如需直接使用 Claude 原生思考/缓存或 Gemini 原生多模态协议，可新增对应类型的供应商并填写以下地址：',
              zhTW: '如需直接使用 Claude 原生思考／快取或 Gemini 原生多模態協定，可新增對應類型的供應商並填寫以下位址：',
            },
            snippets: [
              {
                id: 'cherry-native-fields',
                title: {
                  en: 'Native Protocol Hosts',
                  zhCN: '原生协议地址参考',
                  zhTW: '原生協定位址參考',
                },
                language: 'plaintext',
                code: (baseUrl) => `# Anthropic Native Provider
Provider Type: Anthropic
API Host:      ${baseUrl}
API Key:       sk-your-api-key

# Google Gemini Native Provider
Provider Type: Gemini
API Host:      ${baseUrl}
API Key:       sk-your-api-key`,
              },
            ],
          },
          {
            id: 'cherry-rag-setup',
            title: {
              en: '2. Enable Embedding & Rerank Models for Knowledge Base',
              zhCN: '2. 为知识库启用向量与重排模型',
              zhTW: '2. 為知識庫啟用向量與重排模型',
            },
            description: {
              en: 'Add an embedding model (such as text-embedding-3-small) and optionally a rerank model (such as jina-reranker-v2-base-multilingual) under your provider, ensure their Embedding / Rerank type tags are enabled, then select them when creating a Knowledge Base.',
              zhCN: '在供应商模型列表中添加向量模型（如 text-embedding-3-small）与重排模型（如 jina-reranker-v2-base-multilingual），点击模型设置确认已勾选“嵌入”/“重排”类型标签，即可在左侧“知识库”中选择使用。',
              zhTW: '在供應商模型清單中新增向量模型（如 text-embedding-3-small）與重排模型（如 jina-reranker-v2-base-multilingual），點擊模型設定確認已勾選「嵌入」／「重排」類型標籤，即可在左側「知識庫」中選擇使用。',
            },
          },
        ],
      },
    ],
    usageTips: [
      {
        id: 'cherry-tip-tags',
        command: 'Model Capabilities',
        description: {
          en: 'Click the gear icon next to any added model to toggle Vision, Reasoning, Function Calling, or Embedding tags.',
          zhCN: '点击已添加模型右侧的设置图标，可手动开启视觉、推理、工具调用或向量嵌入标签。',
          zhTW: '點擊已新增模型右側的設定圖示，可手動開啟視覺、推理、工具呼叫或向量嵌入標籤。',
        },
      },
      {
        id: 'cherry-tip-multi',
        command: '@Model Compare',
        description: {
          en: 'Send a single prompt to multiple models side by side to compare quality, speed, and reasoning.',
          zhCN: '在对话中使用多模型同时回答，直观对比不同模型的质量与响应速度。',
          zhTW: '在對話中使用多模型同時回答，直觀對比不同模型的品質與回應速度。',
        },
      },
      {
        id: 'cherry-tip-hash',
        command: 'Trailing #',
        description: {
          en: 'Append # to a custom API Host in Cherry Studio if you want to disable automatic /v1 path completion.',
          zhCN: '在 API 地址末尾加 # 可强制使用精确路径，禁用 Cherry Studio 的自动 /v1 补全。',
          zhTW: '在 API 位址末尾加 # 可強制使用精確路徑，停用 Cherry Studio 的自動 /v1 補全。',
        },
      },
    ],
    troubleshooting: [
      {
        id: 'cherry-faq-404',
        question: {
          en: 'Connection check returns 404 Not Found',
          zhCN: '点击“检查”提示 404 Not Found？',
          zhTW: '點擊「檢查」提示 404 Not Found？',
        },
        answer: {
          en: 'Inspect the preview URL below the API Host box. If it shows /v1/v1/chat/completions, remove /v1 from API Host (leaving the bare origin) and retry.',
          zhCN: '请检查 API 地址输入框下方的预览路径：如果出现 /v1/v1/chat/completions，请删去输入框末尾的 /v1（只保留站点根域名）后重试。',
          zhTW: '請檢查 API 位址輸入框下方的預覽路徑：如果出現 /v1/v1/chat/completions，請刪去輸入框末尾的 /v1（只保留站點根網域）後重試。',
        },
      },
      {
        id: 'cherry-faq-models-empty',
        question: {
          en: 'Fetching models returns an empty list or 401/403 error',
          zhCN: '点击“管理”拉取模型列表为空或报 401/403？',
          zhTW: '點擊「管理」拉取模型清單為空或報 401/403？',
        },
        answer: {
          en: 'Verify the API key is enabled and has remaining quota in Console → API Keys. If your key restricts specific models, you can also click + Add in Cherry Studio and enter the exact model IDs from Model Square.',
          zhCN: '请确认 API 密钥有效、未过期且无多余空格；若令牌限制了模型范围，也可直接在 Cherry Studio 点击“+ 添加”手动输入“模型广场”中的准确模型 ID。',
          zhTW: '請確認 API 金鑰有效、未到期且無多餘空格；若權杖限制了模型範圍，也可直接在 Cherry Studio 點擊「+ 新增」手動輸入「模型廣場」中的準確模型 ID。',
        },
      },
    ],
  },
}
