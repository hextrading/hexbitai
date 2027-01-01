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
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'

import { STATUS_QUERY_KEY } from '@/lib/status-query'

import { Hero } from '../sections/hero'

vi.mock('@lobehub/icons', () => ({
  OpenCode: (props: { className?: string }) => (
    <svg data-testid='opencode-icon' className={props.className} />
  ),
  Codex: {
    Color: (props: { className?: string }) => (
      <svg data-testid='codex-icon' className={props.className} />
    ),
  },
}))

async function renderHero(status: Record<string, unknown> = {}) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  queryClient.setQueryData(STATUS_QUERY_KEY, status)

  const router = createRouter({
    routeTree: createRootRoute({
      component: () => <Hero isAuthenticated={false} />,
    }),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  await router.load()

  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

afterEach(() => {
  cleanup()
})

describe('Home Hero supported applications and docs button', () => {
  test('displays OpenCode and Codex instead of Cherry Studio and CC Switch', async () => {
    await renderHero()

    const openCodeLink = screen.getByRole('link', { name: /OpenCode/i })
    const codexLink = screen.getByRole('link', { name: /Codex/i })

    expect(openCodeLink).toHaveAttribute('href', 'https://opencode.ai')
    expect(codexLink).toHaveAttribute('href', 'https://openai.com/codex')
    expect(screen.queryByRole('link', { name: /Cherry Studio/i })).toBeNull()
    expect(screen.queryByRole('link', { name: /CC Switch/i })).toBeNull()
  })

  test('routes the Docs button internally to /docs even when status has an external docs_link', async () => {
    await renderHero({ docs_link: 'https://external-docs.example.com' })

    const docsLink = screen.getByRole('button', { name: 'Docs' })
    expect(docsLink).toHaveAttribute('href', '/docs')
    expect(docsLink).not.toHaveAttribute('target', '_blank')
  })
})
