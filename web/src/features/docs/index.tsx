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
import { useSearch } from '@tanstack/react-router'
import { BookOpen, Menu } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { CopyButton } from '@/components/copy-button'
import { PublicLayout } from '@/components/layout'
import { PageTransition } from '@/components/page-transition'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useStatus } from '@/hooks/use-status'

import {
  ApiEndpointView,
  ApiOverviewView,
} from './components/api-reference-view'
import { ClientGuideView } from './components/client-guide-view'
import { DocsPagination } from './components/docs-pagination'
import { DocsSidebar } from './components/docs-sidebar'
import { UserGuideView } from './components/user-guide-view'
import {
  ALL_DOC_NAV_ITEMS,
  isApiEndpointPageId,
  isClientGuidePageId,
  isUserGuidePageId,
  resolveDocCodeLanguage,
  resolveDocPageId,
} from './data/navigation'
import { resolveDocsBaseUrl } from './lib/localize'
import type { DocCodeLanguage, DocPageId, DocSectionId } from './types'

const INITIAL_OPEN_SECTIONS: Record<DocSectionId, boolean> = {
  'user-guide': true,
  api: true,
  clients: true,
}

export function Docs() {
  const { t } = useTranslation()
  const search = useSearch({ from: '/docs/' })
  const { status } = useStatus()

  const [searchQuery, setSearchQuery] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [openSections, setOpenSections] = useState<
    Record<DocSectionId, boolean>
  >(INITIAL_OPEN_SECTIONS)

  const urlPageId = resolveDocPageId(search.page)
  const [activePageId, setActivePageId] = useState<DocPageId>(urlPageId)
  const [prevUrlPageId, setPrevUrlPageId] = useState<DocPageId>(urlPageId)
  if (urlPageId !== prevUrlPageId) {
    setPrevUrlPageId(urlPageId)
    setActivePageId(urlPageId)
  }
  const urlCodeLanguage = search.lang
    ? resolveDocCodeLanguage(search.lang)
    : undefined
  const [codeLanguage, setCodeLanguage] = useState<DocCodeLanguage>(
    () => urlCodeLanguage ?? 'curl'
  )
  const [prevUrlCodeLanguage, setPrevUrlCodeLanguage] =
    useState(urlCodeLanguage)
  if (urlCodeLanguage !== prevUrlCodeLanguage) {
    setPrevUrlCodeLanguage(urlCodeLanguage)
    if (urlCodeLanguage) {
      setCodeLanguage(urlCodeLanguage)
    }
  }

  const baseUrl = useMemo(
    () => resolveDocsBaseUrl(status as Record<string, unknown> | null),
    [status]
  )

  const activeItem = useMemo(
    () => ALL_DOC_NAV_ITEMS.find((item) => item.id === activePageId),
    [activePageId]
  )

  const handleToggleSection = useCallback(
    (sectionId: DocSectionId, open: boolean) => {
      setOpenSections((prev) => ({ ...prev, [sectionId]: open }))
    },
    []
  )

  const handleSelectPage = useCallback((pageId: DocPageId) => {
    setMobileNavOpen(false)
    const targetItem = ALL_DOC_NAV_ITEMS.find((item) => item.id === pageId)
    if (targetItem) {
      setOpenSections((prev) =>
        prev[targetItem.section]
          ? prev
          : { ...prev, [targetItem.section]: true }
      )
    }
    setActivePageId(pageId)
    if (
      typeof window !== 'undefined' &&
      typeof window.scrollTo === 'function'
    ) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  let pageContent: React.ReactNode
  if (isUserGuidePageId(activePageId)) {
    pageContent = (
      <UserGuideView pageId={activePageId} onSelectPage={handleSelectPage} />
    )
  } else if (activePageId === 'api-overview') {
    pageContent = (
      <ApiOverviewView baseUrl={baseUrl} onSelectPage={handleSelectPage} />
    )
  } else if (isApiEndpointPageId(activePageId)) {
    pageContent = (
      <ApiEndpointView
        key={activePageId}
        endpointId={activePageId}
        baseUrl={baseUrl}
        codeLanguage={codeLanguage}
        onCodeLanguageChange={setCodeLanguage}
      />
    )
  } else if (isClientGuidePageId(activePageId)) {
    pageContent = (
      <ClientGuideView
        key={activePageId}
        pageId={activePageId}
        baseUrl={baseUrl}
      />
    )
  }

  return (
    <PublicLayout showMainContainer={false}>
      <div className='relative'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-20 dark:opacity-[0.10]'
          style={{
            background: [
              'radial-gradient(ellipse 60% 50% at 20% 20%, oklch(0.72 0.18 250 / 80%) 0%, transparent 70%)',
              'radial-gradient(ellipse 50% 40% at 80% 15%, oklch(0.65 0.15 200 / 60%) 0%, transparent 70%)',
            ].join(', '),
            maskImage:
              'linear-gradient(to bottom, black 35%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 35%, transparent 100%)',
          }}
        />

        <div className='relative mx-auto w-full max-w-7xl px-4 pt-20 pb-14 sm:px-6 lg:px-8'>
          {/* Top Docs Banner: Gateway Base URL + Mobile Nav Trigger */}
          <div className='border-border/60 bg-card/70 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 backdrop-blur-sm'>
            <div className='flex min-w-0 items-center gap-2.5'>
              <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                <SheetTrigger
                  render={
                    <Button
                      type='button'
                      variant='outline'
                      size='sm'
                      className='lg:hidden'
                      aria-label={t('Open documentation menu')}
                    />
                  }
                >
                  <Menu aria-hidden='true' className='size-4' />
                  <span>{t('Contents')}</span>
                </SheetTrigger>
                <SheetContent side='left' className='w-80 p-0'>
                  <SheetHeader className='border-b px-4 py-3.5'>
                    <SheetTitle className='flex items-center gap-2 text-sm font-semibold'>
                      <BookOpen aria-hidden='true' className='size-4' />
                      {t('Documentation')}
                    </SheetTitle>
                  </SheetHeader>
                  <ScrollArea className='h-[calc(100vh-4rem)] overflow-hidden p-4'>
                    <DocsSidebar
                      activePageId={activePageId}
                      searchQuery={searchQuery}
                      openSections={openSections}
                      onToggleSection={handleToggleSection}
                      onSearchChange={setSearchQuery}
                      onSelectPage={handleSelectPage}
                    />
                  </ScrollArea>
                </SheetContent>
              </Sheet>

              <div className='flex min-w-0 items-center gap-2'>
                <BookOpen
                  aria-hidden='true'
                  className='text-primary hidden size-4 shrink-0 sm:block'
                />
                <span className='truncate text-sm font-semibold'>
                  {t('Documentation')}
                </span>
                {activeItem && (
                  <span className='text-muted-foreground hidden truncate text-xs sm:inline'>
                    / {t(activeItem.titleKey)}
                  </span>
                )}
              </div>
            </div>

            <div className='bg-muted/50 flex max-w-full items-center gap-2 rounded-lg border px-2.5 py-1 text-xs'>
              <span className='text-muted-foreground shrink-0'>
                {t('API Base URL')}:
              </span>
              <code className='truncate font-mono'>{baseUrl}</code>
              <CopyButton
                value={baseUrl}
                size='icon'
                className='size-6'
                iconClassName='size-3.5'
                tooltip={t('Copy Base URL')}
              />
            </div>
          </div>

          <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]'>
            {/* Desktop Sticky Sidebar */}
            <aside className='hidden lg:sticky lg:top-20 lg:z-10 lg:block'>
              <ScrollArea className='h-[calc(100vh-6.5rem)] overflow-hidden pr-3'>
                <DocsSidebar
                  activePageId={activePageId}
                  searchQuery={searchQuery}
                  openSections={openSections}
                  onToggleSection={handleToggleSection}
                  onSearchChange={setSearchQuery}
                  onSelectPage={handleSelectPage}
                />
              </ScrollArea>
            </aside>

            {/* Main Documentation Content */}
            <main className='min-w-0'>
              <PageTransition>
                {pageContent}
                <DocsPagination
                  currentPageId={activePageId}
                  onSelectPage={handleSelectPage}
                />
              </PageTransition>
            </main>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
