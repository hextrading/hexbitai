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
import {
  createHighlighterCore,
  type HighlighterCore,
  type LanguageInput,
  type ThemedToken,
} from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

type SupportedShikiLanguage =
  | 'bash'
  | 'csharp'
  | 'css'
  | 'diff'
  | 'dockerfile'
  | 'go'
  | 'html'
  | 'http'
  | 'java'
  | 'javascript'
  | 'json'
  | 'jsx'
  | 'markdown'
  | 'powershell'
  | 'python'
  | 'rust'
  | 'sql'
  | 'toml'
  | 'tsx'
  | 'typescript'
  | 'xml'
  | 'yaml'

const SHIKI_LANGUAGE_ALIASES: Record<string, SupportedShikiLanguage> = {
  bash: 'bash',
  'c#': 'csharp',
  cjs: 'javascript',
  cs: 'csharp',
  csharp: 'csharp',
  css: 'css',
  curl: 'bash',
  diff: 'diff',
  docker: 'dockerfile',
  dockerfile: 'dockerfile',
  go: 'go',
  golang: 'go',
  html: 'html',
  http: 'http',
  java: 'java',
  javascript: 'javascript',
  js: 'javascript',
  json: 'json',
  jsonc: 'json',
  jsx: 'jsx',
  markdown: 'markdown',
  md: 'markdown',
  mdx: 'markdown',
  mjs: 'javascript',
  powershell: 'powershell',
  ps: 'powershell',
  ps1: 'powershell',
  pwsh: 'powershell',
  py: 'python',
  python: 'python',
  rs: 'rust',
  rust: 'rust',
  sh: 'bash',
  shell: 'bash',
  shellscript: 'bash',
  sql: 'sql',
  toml: 'toml',
  ts: 'typescript',
  tsx: 'tsx',
  typescript: 'typescript',
  xml: 'xml',
  yaml: 'yaml',
  yml: 'yaml',
  zsh: 'bash',
}

const LANGUAGE_LOADERS: Record<SupportedShikiLanguage, LanguageInput> = {
  bash: () => import('shiki/langs/bash.mjs'),
  csharp: () => import('shiki/langs/csharp.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  diff: () => import('shiki/langs/diff.mjs'),
  dockerfile: () => import('shiki/langs/dockerfile.mjs'),
  go: () => import('shiki/langs/go.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  http: () => import('shiki/langs/http.mjs'),
  java: () => import('shiki/langs/java.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  jsx: () => import('shiki/langs/jsx.mjs'),
  markdown: () => import('shiki/langs/markdown.mjs'),
  powershell: () => import('shiki/langs/powershell.mjs'),
  python: () => import('shiki/langs/python.mjs'),
  rust: () => import('shiki/langs/rust.mjs'),
  sql: () => import('shiki/langs/sql.mjs'),
  toml: () => import('shiki/langs/toml.mjs'),
  tsx: () => import('shiki/langs/tsx.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
  xml: () => import('shiki/langs/xml.mjs'),
  yaml: () => import('shiki/langs/yaml.mjs'),
}

const DUAL_THEMES = {
  light: 'github-light',
  dark: 'github-dark',
} as const

let highlighterPromise: Promise<HighlighterCore> | null = null
const loadedLanguages = new Set<SupportedShikiLanguage>()
const loadingLanguages = new Map<SupportedShikiLanguage, Promise<void>>()
const tokenCache = new Map<string, ThemedToken[][]>()
const MAX_CACHE_ENTRIES = 200

function cacheKey(code: string, lang: SupportedShikiLanguage): string {
  return `${lang}\0${code}`
}

function resolveShikiLanguage(
  language?: string
): SupportedShikiLanguage | null {
  const normalized = language?.trim().toLowerCase()
  if (!normalized) return null
  return SHIKI_LANGUAGE_ALIASES[normalized] ?? null
}

export function getCachedHighlightedTokens(
  code: string,
  language?: string
): ThemedToken[][] | null {
  const resolved = resolveShikiLanguage(language)
  if (!resolved) return null
  return tokenCache.get(cacheKey(code, resolved)) ?? null
}

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [
        import('shiki/themes/github-light.mjs'),
        import('shiki/themes/github-dark.mjs'),
      ],
      langs: [],
      engine: createJavaScriptRegexEngine({ forgiving: true }),
    })
  }
  return highlighterPromise
}

async function ensureLanguageLoaded(
  highlighter: HighlighterCore,
  lang: SupportedShikiLanguage
): Promise<void> {
  if (loadedLanguages.has(lang)) return

  let pending = loadingLanguages.get(lang)
  if (!pending) {
    pending = highlighter.loadLanguage(LANGUAGE_LOADERS[lang]).then(() => {
      loadedLanguages.add(lang)
      loadingLanguages.delete(lang)
    })
    loadingLanguages.set(lang, pending)
  }

  await pending
}

/**
 * Tokenize source code with Shiki dual themes (`--shiki-light` / `--shiki-dark`).
 * Returns null for plaintext or unsupported languages so callers can render plain text.
 */
export async function highlightCodeToTokens(
  code: string,
  language?: string
): Promise<ThemedToken[][] | null> {
  const resolved = resolveShikiLanguage(language)
  if (!resolved) return null

  const key = cacheKey(code, resolved)
  const cached = tokenCache.get(key)
  if (cached) return cached

  const highlighter = await getHighlighter()
  await ensureLanguageLoaded(highlighter, resolved)

  const result = highlighter.codeToTokens(code, {
    lang: resolved,
    themes: DUAL_THEMES,
    defaultColor: false,
  })

  if (tokenCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = tokenCache.keys().next().value
    if (oldestKey !== undefined) {
      tokenCache.delete(oldestKey)
    }
  }
  tokenCache.set(key, result.tokens)

  return result.tokens
}
