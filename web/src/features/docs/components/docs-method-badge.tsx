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
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

import type { HttpMethod } from '../types'

interface DocsMethodBadgeProps {
  method: HttpMethod
  compact?: boolean
  className?: string
}

const METHOD_TONES: Record<HttpMethod, string> = {
  GET: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  POST: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400',
  WSS: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-400',
}

export function DocsMethodBadge(props: DocsMethodBadgeProps) {
  return (
    <Badge
      variant='outline'
      className={cn(
        'font-mono tracking-wider uppercase',
        props.compact ? 'h-4 px-1.5 text-[10px]' : 'h-5 px-2 text-[11px]',
        METHOD_TONES[props.method],
        props.className
      )}
    >
      {props.method}
    </Badge>
  )
}
