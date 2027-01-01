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
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  CodeBlock,
  CodeBlockCopyButton,
} from '@/components/ai-elements/code-block'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

import { getApiCodeSample } from '../data/api-code-samples'
import { DOC_CODE_LANGUAGES } from '../data/navigation'
import type { ApiEndpointPageId, DocCodeLanguage } from '../types'

interface DocsCodeTabsProps {
  endpointId: ApiEndpointPageId
  baseUrl: string
  language: DocCodeLanguage
  onLanguageChange: (language: DocCodeLanguage) => void
}

export function DocsCodeTabs(props: DocsCodeTabsProps) {
  const { t } = useTranslation()

  const activeLanguageMeta = useMemo(
    () =>
      DOC_CODE_LANGUAGES.find((item) => item.id === props.language) ??
      DOC_CODE_LANGUAGES[0],
    [props.language]
  )

  const code = useMemo(
    () => getApiCodeSample(props.endpointId, props.language, props.baseUrl),
    [props.baseUrl, props.endpointId, props.language]
  )

  return (
    <div className='space-y-2.5'>
      <div className='overflow-x-auto pb-1'>
        <Tabs
          value={props.language}
          onValueChange={(next) =>
            props.onLanguageChange(next as DocCodeLanguage)
          }
        >
          <TabsList className='bg-muted/60 h-9 w-max p-1'>
            {DOC_CODE_LANGUAGES.map((item) => (
              <TabsTrigger
                key={item.id}
                value={item.id}
                className='h-7 px-3 text-xs font-medium'
              >
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <CodeBlock
        code={code}
        language={activeLanguageMeta.highlight}
        title={activeLanguageMeta.label}
        filename={`${props.endpointId}.${activeLanguageMeta.filenameExt}`}
        showToolbar
        enableCollapse={false}
        className='my-0'
      >
        <CodeBlockCopyButton />
      </CodeBlock>

      <p className='text-muted-foreground text-xs'>
        {t(
          'Replace sk-your-api-key or API_KEY with a token created in Console → API Keys.'
        )}
      </p>
    </div>
  )
}
