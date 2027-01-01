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
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { getDocPagination } from '../data/navigation'
import type { DocPageId } from '../types'

interface DocsPaginationProps {
  currentPageId: DocPageId
  onSelectPage: (pageId: DocPageId) => void
}

export function DocsPagination(props: DocsPaginationProps) {
  const { t } = useTranslation()
  const { previous, next } = getDocPagination(props.currentPageId)

  if (!previous && !next) {
    return null
  }

  return (
    <div className='border-border/60 mt-12 grid grid-cols-1 gap-3 border-t pt-6 sm:grid-cols-2'>
      {previous ? (
        <button
          type='button'
          onClick={() => props.onSelectPage(previous.id)}
          className='border-border/60 hover:border-border hover:bg-muted/30 flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors'
        >
          <span className='text-muted-foreground flex items-center gap-1 text-xs'>
            <ArrowLeft aria-hidden='true' className='size-3.5' />
            {t('Previous')}
          </span>
          <span className='text-foreground text-sm font-medium'>
            {t(previous.titleKey)}
          </span>
        </button>
      ) : (
        <div />
      )}

      {next ? (
        <button
          type='button'
          onClick={() => props.onSelectPage(next.id)}
          className='border-border/60 hover:border-border hover:bg-muted/30 flex flex-col items-end gap-1 rounded-xl border p-4 text-right transition-colors'
        >
          <span className='text-muted-foreground flex items-center gap-1 text-xs'>
            {t('Next')}
            <ArrowRight aria-hidden='true' className='size-3.5' />
          </span>
          <span className='text-foreground text-sm font-medium'>
            {t(next.titleKey)}
          </span>
        </button>
      ) : null}
    </div>
  )
}
