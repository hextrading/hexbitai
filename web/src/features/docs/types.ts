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
export type LocalizedText = {
  en: string
  zhCN: string
  zhTW?: string
}

export type DocSectionId = 'user-guide' | 'api' | 'clients'

export type DocCodeLanguage =
  | 'curl'
  | 'javascript'
  | 'python'
  | 'go'
  | 'rust'
  | 'java'
  | 'csharp'

export type ApiEndpointPageId =
  | 'api-chat'
  | 'api-responses'
  | 'api-claude'
  | 'api-gemini'
  | 'api-embeddings'
  | 'api-images'
  | 'api-audio'
  | 'api-rerank'
  | 'api-video'
  | 'api-models'
  | 'api-realtime'

export type UserGuidePageId = 'quick-start' | 'account-auth' | 'console-guide'

export type ClientGuidePageId =
  | 'client-claude-code'
  | 'client-codex'
  | 'client-opencode'
  | 'client-cc-switch'
  | 'client-cherry-studio'

export type DocPageId =
  | UserGuidePageId
  | 'api-overview'
  | ApiEndpointPageId
  | ClientGuidePageId

export type HttpMethod = 'GET' | 'POST' | 'WSS'

export type DocNavItem = {
  id: DocPageId
  section: DocSectionId
  titleKey: string
  summary: LocalizedText
  method?: HttpMethod
  keywords: string[]
}

export type DocNavSection = {
  id: DocSectionId
  titleKey: string
  description: LocalizedText
  items: DocNavItem[]
}

export type DocCalloutTone = 'info' | 'warning' | 'tip'

export type DocCalloutData = {
  tone: DocCalloutTone
  title: LocalizedText
  body: LocalizedText
}

export type ApiHeaderSpec = {
  name: string
  required: boolean
  value: string
  description: LocalizedText
}

export type ApiParamSpec = {
  name: string
  type: string
  required: boolean
  defaultValue?: string
  description: LocalizedText
}

export type ApiResponseSample = {
  id: string
  label: LocalizedText
  language: string
  code: string
}

export type ApiEndpointSpec = {
  id: ApiEndpointPageId
  titleKey: string
  protocol: LocalizedText
  method: HttpMethod
  path: string
  description: LocalizedText
  callout?: DocCalloutData
  headers: ApiHeaderSpec[]
  parameters: ApiParamSpec[]
  secondaryEndpoints?: Array<{
    method: HttpMethod
    path: string
    description: LocalizedText
  }>
  responseSamples: ApiResponseSample[]
}

export type UserGuideCard = {
  id: string
  title: LocalizedText
  description: LocalizedText
  href?: string
  hrefLabelKey?: string
  docPageId?: DocPageId
  bullets?: LocalizedText[]
}

export type UserGuideSection = {
  id: string
  title: LocalizedText
  description?: LocalizedText
  steps?: Array<{
    id: string
    title: LocalizedText
    description: LocalizedText
  }>
  cards?: UserGuideCard[]
  callout?: DocCalloutData
}

export type UserGuidePageData = {
  id: UserGuidePageId
  titleKey: string
  subtitle: LocalizedText
  sections: UserGuideSection[]
}

export type ClientSnippet = {
  id: string
  title: LocalizedText
  filename?: string
  language: string
  code: (baseUrl: string) => string
}

export type ClientVariantTab = {
  id: string
  label: LocalizedText
  summary: LocalizedText
  callout?: DocCalloutData
  steps: Array<{
    id: string
    title: LocalizedText
    description: LocalizedText
    snippets?: ClientSnippet[]
    shellTabs?: {
      id: string
      unix: ClientSnippet
      windows: ClientSnippet
    }
  }>
}

export type ClientFaqItem = {
  id: string
  question: LocalizedText
  answer: LocalizedText
}

export type ClientGuideData = {
  id: ClientGuidePageId
  titleKey: string
  badge: LocalizedText
  subtitle: LocalizedText
  endpointValue: (baseUrl: string) => string
  endpointNote: LocalizedText
  prerequisites: LocalizedText[]
  callout?: DocCalloutData
  tabs: ClientVariantTab[]
  usageTips: Array<{
    id: string
    command: string
    description: LocalizedText
  }>
  troubleshooting: ClientFaqItem[]
}
