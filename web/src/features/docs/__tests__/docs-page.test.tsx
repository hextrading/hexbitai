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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import i18next from 'i18next'
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  test,
  vi,
} from 'vitest'
import z from 'zod'

import { STATUS_QUERY_KEY } from '@/lib/status-query'
import { useAuthStore } from '@/stores/auth-store'
import { useSystemConfigStore } from '@/stores/system-config-store'

import { Docs } from '../index'

const docsSearchSchema = z.object({
  page: z.string().optional().catch(undefined),
  lang: z.string().optional().catch(undefined),
})

async function renderDocsPage(
  initialUrl = '/docs',
  status: Record<string, unknown> = {
    server_address: 'https://gateway.example.com',
  }
) {
  useSystemConfigStore.setState({
    config: {
      ...useSystemConfigStore.getInitialState().config,
      systemName: 'Hexbit AI',
    },
    loading: false,
  })
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  queryClient.setQueryData(STATUS_QUERY_KEY, status)

  const rootRoute = createRootRoute()
  const docsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/docs/',
    validateSearch: docsSearchSchema,
    component: Docs,
  })

  const router = createRouter({
    routeTree: rootRoute.addChildren([docsRoute]),
    history: createMemoryHistory({ initialEntries: [initialUrl] }),
  })
  await router.load()

  const result = render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
  return { ...result, router }
}

// jsdom lacks the Web Animations API used by ScrollArea and window.scrollTo.
const getAnimationsDescriptor = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'getAnimations'
)
const scrollToDescriptor = Object.getOwnPropertyDescriptor(window, 'scrollTo')

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, 'getAnimations', {
    configurable: true,
    value: () => [],
  })
  Object.defineProperty(window, 'scrollTo', {
    configurable: true,
    value: () => undefined,
  })
})

afterAll(() => {
  if (getAnimationsDescriptor) {
    Object.defineProperty(
      HTMLElement.prototype,
      'getAnimations',
      getAnimationsDescriptor
    )
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, 'getAnimations')
  }
  if (scrollToDescriptor) {
    Object.defineProperty(window, 'scrollTo', scrollToDescriptor)
  } else {
    Reflect.deleteProperty(window, 'scrollTo')
  }
})

afterEach(async () => {
  cleanup()
  await act(async () => {
    await i18next.changeLanguage('en')
  })
  useAuthStore.setState(useAuthStore.getInitialState(), true)
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState(), true)
})

describe('Docs page', () => {
  test('renders User Guide by default, falls back on invalid page, and excludes Management API / Admin docs', async () => {
    await renderDocsPage('/docs?page=does-not-exist')

    expect(
      screen.getByRole('heading', { level: 1, name: 'Quick Start' })
    ).toBeInTheDocument()
    expect(screen.getByText('https://gateway.example.com')).toBeInTheDocument()

    const nav = screen.getByRole('navigation', {
      name: 'Documentation navigation',
    })
    expect(within(nav).queryByText(/Management API/i)).toBeNull()
    expect(within(nav).queryByText(/Channels/i)).toBeNull()
    expect(within(nav).queryByText(/System Settings/i)).toBeNull()
    expect(document.querySelector('footer')).toBeNull()
    expect(screen.queryByText('Powerful API Management Platform')).toBeNull()
  })

  test('supports collapsing and expanding sidebar sections and keeps desktop scroll container bounded', async () => {
    const user = userEvent.setup()
    await renderDocsPage('/docs')

    const nav = screen.getByRole('navigation', {
      name: 'Documentation navigation',
    })
    const scrollAreaRoot = nav.closest('[data-slot="scroll-area"]')
    expect(scrollAreaRoot).not.toBeNull()
    expect(scrollAreaRoot?.className).toContain('h-[calc(100vh-6.5rem)]')
    expect(scrollAreaRoot?.className).toContain('overflow-hidden')

    const clientsToggle = within(nav).getByRole('button', {
      name: 'Client Integration',
    })
    const apiToggle = within(nav).getByRole('button', {
      name: 'API Integration',
    })
    expect(
      clientsToggle.compareDocumentPosition(apiToggle) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    expect(apiToggle).toHaveAttribute('aria-expanded', 'true')
    expect(
      within(nav).getByRole('button', { name: /Chat Completions/ })
    ).toBeVisible()

    await user.click(apiToggle)
    expect(apiToggle).toHaveAttribute('aria-expanded', 'false')
    expect(
      within(nav).queryByRole('button', { name: /Chat Completions/ })
    ).toBeNull()

    await user.click(apiToggle)
    expect(apiToggle).toHaveAttribute('aria-expanded', 'true')
    expect(
      within(nav).getByRole('button', { name: /Chat Completions/ })
    ).toBeVisible()
  })

  test('navigates across User Guide sections (Sign Up & Sign In, Console Guide)', async () => {
    const user = userEvent.setup()
    const { router } = await renderDocsPage('/docs')
    const initialHref = router.state.location.href

    const nav = screen.getByRole('navigation', {
      name: 'Documentation navigation',
    })

    await user.click(
      within(nav).getByRole('button', { name: 'Sign Up & Sign In' })
    )
    expect(
      screen.getByRole('heading', { level: 1, name: 'Sign Up & Sign In' })
    ).toBeInTheDocument()
    expect(screen.getByText('Account Registration')).toBeInTheDocument()
    expect(
      screen.getByText('Two-Factor Authentication (2FA)')
    ).toBeInTheDocument()

    await user.click(within(nav).getByRole('button', { name: 'Console Guide' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Console Guide' })
    ).toBeInTheDocument()
    expect(screen.getByText('API Key Management')).toBeInTheDocument()
    expect(
      screen.getByText('Wallet, Top-Up & Subscriptions')
    ).toBeInTheDocument()
    expect(router.state.location.href).toBe(initialHref)
  })

  test('renders AI Model API examples in all 7 languages and response samples with live base URL', async () => {
    const user = userEvent.setup()
    const scrollToSpy = vi.spyOn(window, 'scrollTo')
    const { router } = await renderDocsPage('/docs?page=api-chat')
    scrollToSpy.mockClear()
    const initialHref = router.state.location.href

    expect(
      screen.getByRole('heading', { level: 1, name: 'Chat Completions' })
    ).toBeInTheDocument()
    expect(
      screen.getByText('https://gateway.example.com/v1/chat/completions')
    ).toBeInTheDocument()

    const expectedSnippets: Array<[string, RegExp]> = [
      [
        'cURL',
        /curl -X POST "https:\/\/gateway\.example\.com\/v1\/chat\/completions"/,
      ],
      [
        'JavaScript',
        /await fetch\('https:\/\/gateway\.example\.com\/v1\/chat\/completions'/,
      ],
      ['Python', /from openai import OpenAI/],
      ['Go', /package main/],
      ['Rust', /use reqwest::Client;/],
      ['Java', /public class ChatCompletionsExample/],
      ['C#', /using System\.Net\.Http\.Headers;/],
    ]

    for (const [label, pattern] of expectedSnippets) {
      const tab = screen.getByRole('tab', { name: label })
      await user.click(tab)
      expect(tab).toHaveAttribute('aria-selected', 'true')
      const editor = screen.getByRole('textbox', { name: label })
      expect(editor.textContent).toMatch(pattern)
    }

    // Switching code example tabs must happen in place without route navigation
    // or jumping the viewport back to the top of the page.
    expect(router.state.location.href).toBe(initialHref)
    expect(scrollToSpy).not.toHaveBeenCalled()
    scrollToSpy.mockRestore()

    const responseSample = screen.getByRole('textbox', {
      name: 'Standard JSON',
    })
    expect(responseSample.textContent).toContain('"chat.completion"')

    await user.click(screen.getByRole('tab', { name: 'Streaming (SSE)' }))
    const sseSample = screen.getByRole('textbox', { name: 'Streaming (SSE)' })
    expect(sseSample.textContent).toContain('data: [DONE]')
  })

  test('renders Claude Code (CLI & Desktop), Codex (CLI & Desktop), and OpenCode guides', async () => {
    const user = userEvent.setup()
    await renderDocsPage('/docs?page=client-claude-code')

    expect(
      screen.getByRole('heading', { level: 1, name: 'Claude Code' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('tab', { name: 'CLI (Terminal)' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', { name: '~/.claude/settings.json' })
        .textContent
    ).toContain('"ANTHROPIC_BASE_URL": "https://gateway.example.com"')

    await user.click(screen.getByRole('tab', { name: 'Desktop App' }))
    expect(
      screen.getByText('Why Desktop Apps Need settings.json')
    ).toBeInTheDocument()

    const nav = screen.getByRole('navigation', {
      name: 'Documentation navigation',
    })
    await user.click(within(nav).getByRole('button', { name: 'Codex' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Codex' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', { name: '~/.codex/config.toml' }).textContent
    ).toContain('base_url = "https://gateway.example.com/v1"')
    expect(
      screen.getByRole('textbox', { name: '~/.codex/config.toml' }).textContent
    ).toContain('wire_api = "responses"')

    await user.click(screen.getByRole('tab', { name: 'Desktop App' }))
    expect(
      screen.getByRole('textbox', { name: '~/.codex/auth.json' }).textContent
    ).toContain('"auth_mode": "apikey"')

    await user.click(within(nav).getByRole('button', { name: 'OpenCode' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'OpenCode' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', {
        name: '~/.config/opencode/opencode.json',
      }).textContent
    ).toContain('@ai-sdk/openai-compatible')

    await user.click(within(nav).getByRole('button', { name: 'CC Switch' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'CC Switch' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('tab', { name: 'One-Click Import (Recommended)' })
    ).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: 'Manual Setup' }))
    expect(
      screen.getByRole('textbox', {
        name: 'Endpoint Reference by Target CLI',
      }).textContent
    ).toContain('https://gateway.example.com/v1')

    await user.click(within(nav).getByRole('button', { name: 'Cherry Studio' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Cherry Studio' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', {
        name: 'Cherry Studio Provider Settings',
      }).textContent
    ).toContain('API Host:      https://gateway.example.com/v1')
    await user.click(
      screen.getByRole('tab', { name: 'Anthropic / Gemini & Knowledge Base' })
    )
    expect(
      screen.getByRole('textbox', { name: 'Native Protocol Hosts' }).textContent
    ).toContain('Provider Type: Anthropic')
  })

  test('filters sidebar pages and shows empty state when no results match', async () => {
    const user = userEvent.setup()
    await renderDocsPage('/docs')

    const searchInput = screen.getByRole('searchbox', {
      name: 'Filter documentation...',
    })
    await user.type(searchInput, 'rerank')

    const nav = screen.getByRole('navigation', {
      name: 'Documentation navigation',
    })
    expect(
      within(nav).getByRole('button', { name: /Rerank/ })
    ).toBeInTheDocument()
    expect(within(nav).queryByRole('button', { name: 'Codex' })).toBeNull()

    await user.clear(searchInput)
    await user.type(searchInput, 'nonexistent-topic-xyz')
    expect(screen.getByText('No matching documentation')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear filter' }))
    expect(
      within(nav).getByRole('button', { name: 'Codex' })
    ).toBeInTheDocument()
  })

  test('updates localized documentation copy when interface language changes', async () => {
    await renderDocsPage('/docs?page=quick-start')

    expect(screen.getByText('Get Started in 4 Steps')).toBeInTheDocument()

    await act(async () => {
      await i18next.changeLanguage('zhCN')
    })

    expect(screen.getByText('四步快速上手')).toBeInTheDocument()

    await act(async () => {
      await i18next.changeLanguage('zhTW')
    })

    expect(
      screen.getByText('建立 API 金鑰', { exact: false })
    ).toBeInTheDocument()
  })
})
