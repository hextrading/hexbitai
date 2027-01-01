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
import { afterEach, describe, expect, test } from 'vitest'

import { STATUS_QUERY_KEY } from '@/lib/status-query'
import { useSystemConfigStore } from '@/stores/system-config-store'

import { Footer } from '../footer'

async function renderFooter(options?: {
  footerHtml?: string
  systemName?: string
  status?: Record<string, unknown>
}): Promise<void> {
  useSystemConfigStore.getState().setConfig({
    footerHtml: options?.footerHtml,
    ...(options?.systemName ? { systemName: options.systemName } : {}),
  })
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  queryClient.setQueryData(STATUS_QUERY_KEY, options?.status ?? {})
  const router = createRouter({
    routeTree: createRootRoute({
      component: () => <Footer />,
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
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState(), true)
})

describe('custom footer HTML', () => {
  test('footer HTML with an inline event handler renders without the handler', async () => {
    await renderFooter({
      footerHtml:
        '<a href="https://example.com">Support</a><img src="x" onerror="alert(1)">',
    })

    expect(document.querySelector('footer img')).not.toBeNull()
    expect(document.querySelector('footer [onerror]')).toBeNull()
  })

  test('footer link opening a new tab keeps target and gains noopener', async () => {
    await renderFooter({
      footerHtml:
        '<a href="https://example.com/support" target="_blank">Support</a>',
    })

    const link = document.querySelector(
      'footer a[href="https://example.com/support"]'
    )

    expect(link).toHaveAttribute('target', '_blank')
    expect(link?.getAttribute('rel')?.split(' ')).toEqual(
      expect.arrayContaining(['noopener', 'noreferrer'])
    )
  })

  test('footer HTML renders in the page DOM so anchors and page styles reach it', async () => {
    await renderFooter({
      footerHtml:
        '<p id="contact">Contact: <a href="https://example.com">example.com</a></p>',
    })

    expect(document.querySelector('#contact')).toHaveTextContent(
      'Contact: example.com'
    )
  })

  test('custom footer HTML omits New API attribution while preserving legal links when enabled', async () => {
    await renderFooter({
      footerHtml: '<p>Custom Footer</p>',
      status: { user_agreement_enabled: true, privacy_policy_enabled: true },
    })

    expect(screen.getByText('Custom Footer')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'User Agreement' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Privacy Policy' })
    ).toBeInTheDocument()
    expect(
      document.querySelector(
        'footer a[href="https://github.com/QuantumNous/new-api"]'
      )
    ).toBeNull()
    expect(screen.queryByText(/New API/i)).not.toBeInTheDocument()
  })
})

describe('default footer copyright', () => {
  test('renders site copyright without New API attribution', async () => {
    await renderFooter({
      systemName: 'Hexbit AI',
      status: { privacy_policy_enabled: true },
    })

    expect(
      screen.getByText(/Hexbit AI\.\s*footer\.defaultCopyright/)
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Privacy Policy' })
    ).toBeInTheDocument()
    expect(
      document.querySelector(
        'footer a[href="https://github.com/QuantumNous/new-api"]'
      )
    ).toBeNull()
    expect(screen.queryByText(/New API/i)).not.toBeInTheDocument()
  })

  test('falls back to Hexbit AI when system name is empty', async () => {
    useSystemConfigStore.getState().setConfig({ systemName: '' })
    await renderFooter()

    expect(
      screen.getByText(/Hexbit AI\.\s*footer\.defaultCopyright/)
    ).toBeInTheDocument()
    expect(screen.queryByText(/New API/i)).not.toBeInTheDocument()
  })

  test('routes demo-mode documentation column links internally to /docs', async () => {
    useSystemConfigStore.getState().setConfig({ demoSiteEnabled: true })
    await renderFooter()

    for (const key of [
      'footer.columns.docs.links.quickStart',
      'footer.columns.docs.links.installation',
      'footer.columns.docs.links.apiDocs',
    ]) {
      const link = screen.getByRole('link', { name: key })
      expect(link.getAttribute('href')).toMatch(/^\/docs(\?|$)/)
      expect(link).not.toHaveAttribute('target', '_blank')
    }
  })
})
