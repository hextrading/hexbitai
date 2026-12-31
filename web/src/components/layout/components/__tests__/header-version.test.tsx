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
import type { ReactNode } from 'react'
import { afterEach, describe, expect, test } from 'vitest'

import { SidebarProvider } from '@/components/ui/sidebar'
import { ROLE } from '@/lib/roles'
import { STATUS_QUERY_KEY } from '@/lib/status-query'
import { useAuthStore } from '@/stores/auth-store'
import { useSystemConfigStore } from '@/stores/system-config-store'

import { AppHeader } from '../app-header'
import { PublicHeader } from '../public-header'

async function renderInRouter(
  element: ReactNode,
  version: string
): Promise<void> {
  useAuthStore
    .getState()
    .auth.setUser({ id: 1, username: 'admin', role: ROLE.ADMIN })
  useSystemConfigStore.setState({
    config: {
      ...useSystemConfigStore.getInitialState().config,
      systemName: 'HexBitAI',
    },
    loading: false,
  })
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  queryClient.setQueryData(STATUS_QUERY_KEY, {
    system_name: 'HexBitAI',
    version,
  })
  const router = createRouter({
    routeTree: createRootRoute({
      component: () => element,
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
  useAuthStore.setState(useAuthStore.getInitialState(), true)
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState(), true)
})

describe('header version display', () => {
  test.each(['', 'v0.0.0'])(
    'AppHeader does not render unknown version text for admin when server version is %j',
    async (version) => {
      await renderInRouter(
        <SidebarProvider>
          <AppHeader
            showTopNav={false}
            showSearch={false}
            showNotifications={false}
            showConfigDrawer={false}
            showProfileDropdown={false}
          />
        </SidebarProvider>,
        version
      )

      expect(screen.getByText('HexBitAI')).toBeInTheDocument()
      expect(screen.queryByText('Unknown version')).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', { name: /System updates/i })
      ).not.toBeInTheDocument()
    }
  )

  test.each(['', 'v0.0.0'])(
    'PublicHeader does not render unknown version text for admin when server version is %j',
    async (version) => {
      await renderInRouter(
        <PublicHeader
          showThemeSwitch={false}
          showLanguageSwitcher={false}
          showNotifications={false}
          showAuthButtons={false}
        />,
        version
      )

      expect(screen.getByText('HexBitAI')).toBeInTheDocument()
      expect(screen.queryByText('Unknown version')).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', { name: /System updates/i })
      ).not.toBeInTheDocument()
    }
  )
})
