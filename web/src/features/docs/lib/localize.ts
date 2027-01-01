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
import { normalizeInterfaceLanguage } from '@/i18n/languages'

import type { LocalizedText } from '../types'

/**
 * Resolve localized documentation prose for the active interface language.
 * Falls back to English for non-Chinese interface languages, and uses zhCN
 * when a zhTW variant is not explicitly specified.
 */
export function pickDocText(text: LocalizedText, language?: string): string {
  const normalized = normalizeInterfaceLanguage(language)
  if (normalized === 'zhTW') {
    return text.zhTW ?? text.zhCN
  }
  if (normalized === 'zhCN') {
    return text.zhCN
  }
  return text.en
}

/**
 * Determine the public gateway base URL (without trailing slash) for code
 * samples and client configuration snippets.
 */
export function resolveDocsBaseUrl(
  status: Record<string, unknown> | null | undefined
): string {
  const nestedData = status?.data as Record<string, unknown> | undefined
  const candidate =
    status?.server_address ??
    status?.serverAddress ??
    nestedData?.server_address ??
    nestedData?.serverAddress

  if (typeof candidate === 'string' && candidate.trim().length > 0) {
    return candidate.trim().replace(/\/+$/, '')
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '')
  }

  return 'https://api.example.com'
}

/**
 * Convert an HTTP(S) base URL to its corresponding WS(S) URL for Realtime API
 * examples.
 */
export function toWebSocketBaseUrl(baseUrl: string): string {
  if (baseUrl.startsWith('https://')) {
    return `wss://${baseUrl.slice('https://'.length)}`
  }
  if (baseUrl.startsWith('http://')) {
    return `ws://${baseUrl.slice('http://'.length)}`
  }
  return baseUrl
}
