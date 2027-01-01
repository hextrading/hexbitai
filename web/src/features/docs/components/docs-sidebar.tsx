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
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  Laptop,
  Search,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

import { DOC_NAV_SECTIONS } from '../data/navigation'
import { pickDocText } from '../lib/localize'
import type { DocPageId, DocSectionId } from '../types'
import { DocsMethodBadge } from './docs-method-badge'

interface DocsSidebarProps {
  activePageId: DocPageId
  searchQuery: string
  openSections: Record<DocSectionId, boolean>
  onToggleSection: (sectionId: DocSectionId, open: boolean) => void
  onSearchChange: (value: string) => void
  onSelectPage: (pageId: DocPageId) => void
  className?: string
}

const SECTION_ICONS: Record<DocSectionId, LucideIcon> = {
  'user-guide': BookOpen,
  clients: Laptop,
  api: Code2,
}

export function DocsSidebar(props: DocsSidebarProps) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language
  const hasSearchQuery = props.searchQuery.trim().length > 0

  const filteredSections = useMemo(() => {
    const query = props.searchQuery.trim().toLowerCase()
    if (!query) {
      return DOC_NAV_SECTIONS
    }

    return DOC_NAV_SECTIONS.map((section) => {
      const sectionTitle = t(section.titleKey).toLowerCase()
      const items = section.items.filter((item) => {
        if (sectionTitle.includes(query)) return true
        if (t(item.titleKey).toLowerCase().includes(query)) return true
        if (item.titleKey.toLowerCase().includes(query)) return true
        if (pickDocText(item.summary, lang).toLowerCase().includes(query)) {
          return true
        }
        return item.keywords.some((kw) => kw.toLowerCase().includes(query))
      })
      return { ...section, items }
    }).filter((section) => section.items.length > 0)
  }, [lang, props.searchQuery, t])

  return (
    <nav
      aria-label={t('Documentation navigation')}
      className={cn('flex flex-col gap-4 pb-6', props.className)}
    >
      <div className='relative'>
        <Search
          aria-hidden='true'
          className='text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2'
        />
        <Input
          type='search'
          value={props.searchQuery}
          onChange={(event) => props.onSearchChange(event.target.value)}
          placeholder={t('Filter documentation...')}
          aria-label={t('Filter documentation...')}
          className='h-8 pr-8 pl-8 text-xs'
        />
        {props.searchQuery.length > 0 && (
          <Button
            type='button'
            variant='ghost'
            size='icon-xs'
            aria-label={t('Clear search')}
            onClick={() => props.onSearchChange('')}
            className='text-muted-foreground hover:text-foreground absolute top-1/2 right-1 -translate-y-1/2'
          >
            <X className='size-3.5' />
          </Button>
        )}
      </div>

      {filteredSections.length === 0 ? (
        <EmptyState
          icon={Search}
          title={t('No matching documentation')}
          description={t('Try a different keyword or clear the filter.')}
          className='min-h-[180px] p-4'
          action={
            <Button
              type='button'
              variant='outline'
              size='sm'
              onClick={() => props.onSearchChange('')}
            >
              {t('Clear filter')}
            </Button>
          }
        />
      ) : (
        <div className='space-y-3'>
          {filteredSections.map((section) => {
            const SectionIcon = SECTION_ICONS[section.id]
            const isOpen = hasSearchQuery || props.openSections[section.id]
            const ChevronIcon = isOpen ? ChevronDown : ChevronRight

            return (
              <Collapsible
                key={section.id}
                open={isOpen}
                onOpenChange={(nextOpen) =>
                  props.onToggleSection(section.id, nextOpen)
                }
                className='space-y-1'
              >
                <CollapsibleTrigger
                  type='button'
                  className='text-muted-foreground hover:bg-muted/50 hover:text-foreground flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold tracking-wider uppercase transition-colors'
                >
                  <span className='flex min-w-0 items-center gap-1.5'>
                    <SectionIcon
                      aria-hidden='true'
                      className='size-3.5 shrink-0'
                    />
                    <span className='truncate'>{t(section.titleKey)}</span>
                  </span>
                  <ChevronIcon
                    aria-hidden='true'
                    className='size-3.5 shrink-0 opacity-70'
                  />
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <ul className='border-border/60 ml-3.5 space-y-0.5 border-l pt-0.5 pl-2.5'>
                    {section.items.map((item) => {
                      const isActive = item.id === props.activePageId
                      return (
                        <li key={item.id}>
                          <button
                            type='button'
                            aria-current={isActive ? 'page' : undefined}
                            onClick={() => props.onSelectPage(item.id)}
                            className={cn(
                              'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors',
                              isActive
                                ? 'bg-primary/10 text-primary font-medium'
                                : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                            )}
                          >
                            <span className='truncate'>{t(item.titleKey)}</span>
                            {item.method && (
                              <DocsMethodBadge method={item.method} compact />
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            )
          })}
        </div>
      )}
    </nav>
  )
}
