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
import { CheckCircle2, Terminal } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  CodeBlock,
  CodeBlockCopyButton,
} from '@/components/ai-elements/code-block'
import { CopyButton } from '@/components/copy-button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

import { CLIENT_GUIDES } from '../data/client-guides'
import { pickDocText } from '../lib/localize'
import type { ClientGuidePageId, ClientSnippet } from '../types'
import { DocsCallout } from './docs-callout'

interface ClientShellTabsProps {
  unix: ClientSnippet
  windows: ClientSnippet
  baseUrl: string
}

function ClientShellTabs(props: ClientShellTabsProps) {
  const { i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language
  const [osTab, setOsTab] = useState<'unix' | 'windows'>('unix')
  const snippet = osTab === 'unix' ? props.unix : props.windows

  return (
    <div className='space-y-2'>
      <Tabs
        value={osTab}
        onValueChange={(next) => setOsTab(next as 'unix' | 'windows')}
      >
        <TabsList className='bg-muted/60 h-8 p-0.5'>
          <TabsTrigger value='unix' className='h-7 px-3 text-xs'>
            {pickDocText(props.unix.title, lang)}
          </TabsTrigger>
          <TabsTrigger value='windows' className='h-7 px-3 text-xs'>
            {pickDocText(props.windows.title, lang)}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <CodeBlock
        code={snippet.code(props.baseUrl)}
        language={snippet.language}
        title={pickDocText(snippet.title, lang)}
        filename={snippet.filename}
        showToolbar
        enableCollapse={false}
        className='my-0'
      >
        <CodeBlockCopyButton />
      </CodeBlock>
    </div>
  )
}

interface ClientGuideViewProps {
  pageId: ClientGuidePageId
  baseUrl: string
}

export function ClientGuideView(props: ClientGuideViewProps) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language
  const guide = CLIENT_GUIDES[props.pageId]

  const [activeTabId, setActiveTabId] = useState<string>(
    guide.tabs[0]?.id ?? ''
  )

  const resolvedTabId = guide.tabs.some((tab) => tab.id === activeTabId)
    ? activeTabId
    : (guide.tabs[0]?.id ?? '')

  const endpoint = guide.endpointValue(props.baseUrl)

  return (
    <article className='space-y-8'>
      <header className='space-y-3'>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='text-primary text-xs font-semibold tracking-wider uppercase'>
            {t('Client Integration')}
          </span>
          <Badge variant='secondary' className='text-xs'>
            {pickDocText(guide.badge, lang)}
          </Badge>
        </div>

        <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
          {t(guide.titleKey)}
        </h1>

        <p className='text-muted-foreground text-sm leading-relaxed sm:text-base'>
          {pickDocText(guide.subtitle, lang)}
        </p>

        <Card size='sm'>
          <CardHeader className='gap-1.5'>
            <CardTitle className='text-xs font-semibold tracking-wider uppercase'>
              {t('Recommended Base URL')}
            </CardTitle>
            <CardDescription className='space-y-2'>
              <div className='bg-muted/50 flex items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-xs sm:text-sm'>
                <code className='text-foreground truncate'>{endpoint}</code>
                <CopyButton
                  value={endpoint}
                  size='icon'
                  className='size-7'
                  iconClassName='size-3.5'
                  tooltip={t('Copy Base URL')}
                />
              </div>
              <p className='text-xs leading-relaxed'>
                {pickDocText(guide.endpointNote, lang)}
              </p>
            </CardDescription>
          </CardHeader>
        </Card>
      </header>

      {guide.callout && <DocsCallout callout={guide.callout} />}

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Prerequisites')}
        </h2>
        <ul className='bg-card space-y-2 rounded-xl border p-4 text-sm'>
          {guide.prerequisites.map((item) => (
            <li key={item.en} className='flex items-start gap-2.5'>
              <CheckCircle2
                aria-hidden='true'
                className='text-primary mt-0.5 size-4 shrink-0'
              />
              <span className='text-muted-foreground leading-relaxed'>
                {pickDocText(item, lang)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className='space-y-4'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Configuration & Setup')}
        </h2>

        <Tabs
          value={resolvedTabId}
          onValueChange={(next) => setActiveTabId(String(next))}
          className='gap-4'
        >
          <TabsList className='bg-muted/60 h-9 w-fit p-1'>
            {guide.tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className='h-7 px-3 text-xs font-medium sm:text-sm'
              >
                {pickDocText(tab.label, lang)}
              </TabsTrigger>
            ))}
          </TabsList>

          {guide.tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className='space-y-5'>
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {pickDocText(tab.summary, lang)}
              </p>

              {tab.callout && <DocsCallout callout={tab.callout} />}

              <div className='space-y-5'>
                {tab.steps.map((step) => (
                  <Card key={step.id} size='sm'>
                    <CardHeader>
                      <CardTitle className='text-base font-semibold'>
                        {pickDocText(step.title, lang)}
                      </CardTitle>
                      <CardDescription className='leading-relaxed'>
                        {pickDocText(step.description, lang)}
                      </CardDescription>
                    </CardHeader>

                    {(step.snippets || step.shellTabs) && (
                      <CardContent className='space-y-3 pt-0'>
                        {step.shellTabs && (
                          <ClientShellTabs
                            unix={step.shellTabs.unix}
                            windows={step.shellTabs.windows}
                            baseUrl={props.baseUrl}
                          />
                        )}

                        {step.snippets?.map((snippet) => (
                          <CodeBlock
                            key={snippet.id}
                            code={snippet.code(props.baseUrl)}
                            language={snippet.language}
                            title={pickDocText(snippet.title, lang)}
                            filename={snippet.filename}
                            showToolbar
                            enableCollapse={false}
                            className='my-0'
                          >
                            <CodeBlockCopyButton />
                          </CodeBlock>
                        ))}
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Useful Commands & Tips')}
        </h2>
        <div className='grid gap-3 sm:grid-cols-3'>
          {guide.usageTips.map((tip) => (
            <Card key={tip.id} size='sm'>
              <CardHeader className='gap-1.5'>
                <CardTitle className='flex items-center gap-1.5 font-mono text-xs font-semibold'>
                  <Terminal
                    aria-hidden='true'
                    className='text-primary size-3.5 shrink-0'
                  />
                  <span className='truncate'>{tip.command}</span>
                </CardTitle>
                <CardDescription className='text-xs leading-relaxed'>
                  {pickDocText(tip.description, lang)}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Troubleshooting')}
        </h2>
        <Accordion className='bg-card rounded-xl border px-4'>
          {guide.troubleshooting.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className='text-left text-sm font-medium hover:no-underline'>
                {pickDocText(faq.question, lang)}
              </AccordionTrigger>
              <AccordionContent className='text-muted-foreground leading-relaxed'>
                {pickDocText(faq.answer, lang)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </article>
  )
}
