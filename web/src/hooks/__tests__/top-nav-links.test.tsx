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
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test } from 'vitest'

import { PublicHeader } from '@/components/layout/components/public-header'
import { useTopNavLinks } from '@/hooks/use-top-nav-links'
import { STATUS_QUERY_KEY } from '@/lib/status-query'
import { useAuthStore } from '@/stores/auth-store'
import { useSystemConfigStore } from '@/stores/system-config-store'

function NavProbe() {
  const links = useTopNavLinks()
  return (
    <ul data-testid='nav-probe'>
      {links.map((link) => (
        <li
          key={link.href}
          data-href={link.href}
          data-external={String(Boolean(link.external))}
        >
          {link.title}
        </li>
      ))}
    </ul>
  )
}

async function renderWithRouter(
  status: Record<string, unknown>,
  initialPath = '/'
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
  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => (
      <>
        <PublicHeader
          showThemeSwitch={false}
          showLanguageSwitcher={false}
          showNotifications={false}
          showAuthButtons={false}
        />
        <NavProbe />
      </>
    ),
  })
  const docsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/docs',
    component: () => (
      <>
        <PublicHeader
          showThemeSwitch={false}
          showLanguageSwitcher={false}
          showNotifications={false}
          showAuthButtons={false}
        />
        <NavProbe />
      </>
    ),
  })

  const router = createRouter({
    routeTree: rootRoute.addChildren([homeRoute, docsRoute]),
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  })
  await router.load()

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

afterEach(() => {
  cleanup()
  useAuthStore.setState(useAuthStore.getInitialState(), true)
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState(), true)
})

describe('useTopNavLinks Docs entry', () => {
  test('routes Docs internally to /docs even when status provides an external docs_link', async () => {
    await renderWithRouter({
      docs_link: 'https://external-docs.example.com',
      HeaderNavModules: JSON.stringify({ docs: true }),
    })

    const docsProbe = screen
      .getByTestId('nav-probe')
      .querySelector('li[data-href="/docs"]')
    expect(docsProbe).not.toBeNull()
    expect(docsProbe).toHaveAttribute('data-external', 'false')

    const headerLinks = screen.getAllByRole('link', { name: 'Docs' })
    expect(headerLinks.length).toBeGreaterThan(0)
    for (const link of headerLinks) {
      expect(link).toHaveAttribute('href', '/docs')
      expect(link).not.toHaveAttribute('target', '_blank')
    }
  })

  test('omits Docs link when HeaderNavModules disables docs', async () => {
    await renderWithRouter({
      HeaderNavModules: JSON.stringify({ docs: false }),
    })

    expect(
      screen.getByTestId('nav-probe').querySelector('li[data-href="/docs"]')
    ).toBeNull()
    expect(screen.queryByRole('link', { name: 'Docs' })).toBeNull()
  })
})
