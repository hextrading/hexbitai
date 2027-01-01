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
import { AlertTriangle, Info, Lightbulb } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { cn } from '@/lib/utils'

import { pickDocText } from '../lib/localize'
import type { DocCalloutData } from '../types'

interface DocsCalloutProps {
  callout: DocCalloutData
  className?: string
}

const TONE_CLASS: Record<DocCalloutData['tone'], string> = {
  info: 'border-blue-500/25 bg-blue-500/5 [&>svg]:text-blue-600 dark:[&>svg]:text-blue-400',
  warning:
    'border-amber-500/30 bg-amber-500/5 [&>svg]:text-amber-600 dark:[&>svg]:text-amber-400',
  tip: 'border-emerald-500/25 bg-emerald-500/5 [&>svg]:text-emerald-600 dark:[&>svg]:text-emerald-400',
}

export function DocsCallout(props: DocsCalloutProps) {
  const { i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language

  let Icon = Info
  if (props.callout.tone === 'warning') {
    Icon = AlertTriangle
  } else if (props.callout.tone === 'tip') {
    Icon = Lightbulb
  }

  return (
    <Alert
      className={cn(
        'px-4 py-3',
        TONE_CLASS[props.callout.tone],
        props.className
      )}
    >
      <Icon aria-hidden='true' className='size-4' />
      <AlertTitle className='text-sm font-semibold'>
        {pickDocText(props.callout.title, lang)}
      </AlertTitle>
      <AlertDescription className='mt-1 leading-relaxed'>
        {pickDocText(props.callout.body, lang)}
      </AlertDescription>
    </Alert>
  )
}
