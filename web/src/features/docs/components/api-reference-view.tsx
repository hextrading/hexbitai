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
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  CodeBlock,
  CodeBlockCopyButton,
} from '@/components/ai-elements/code-block'
import { CopyButton } from '@/components/copy-button'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

import {
  API_ENDPOINTS,
  API_ERROR_CODES,
  API_ERROR_SAMPLE_JSON,
  API_PROTOCOL_MATRIX,
} from '../data/api-endpoints'
import { DOC_NAV_SECTIONS } from '../data/navigation'
import { pickDocText, toWebSocketBaseUrl } from '../lib/localize'
import type { ApiEndpointPageId, DocCodeLanguage, DocPageId } from '../types'
import { DocsCallout } from './docs-callout'
import { DocsCodeTabs } from './docs-code-tabs'
import { DocsMethodBadge } from './docs-method-badge'

interface ApiOverviewViewProps {
  baseUrl: string
  onSelectPage: (pageId: DocPageId) => void
}

export function ApiOverviewView(props: ApiOverviewViewProps) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language

  const apiSection = DOC_NAV_SECTIONS.find((section) => section.id === 'api')
  const endpointItems =
    apiSection?.items.filter((item) => item.id !== 'api-overview') ?? []

  return (
    <article className='space-y-8'>
      <header className='space-y-2'>
        <p className='text-primary text-xs font-semibold tracking-wider uppercase'>
          {t('API Integration')}
        </p>
        <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
          {t('API Overview & Auth')}
        </h1>
        <p className='text-muted-foreground text-sm leading-relaxed sm:text-base'>
          {pickDocText(
            {
              en: 'Invoke chat, reasoning, embeddings, image, audio, rerank, video, and realtime AI models through standard protocols using a single API key.',
              zhCN: '使用同一把 API 密钥，通过标准化协议调用对话、Responses、Claude、Gemini、向量嵌入、图像、语音、重排、视频生成与实时接口。',
              zhTW: '使用同一把 API 金鑰，透過標準化協定呼叫對話、Responses、Claude、Gemini、向量嵌入、圖像、語音、重排、影片生成與即時介面。',
            },
            lang
          )}
        </p>
      </header>

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Base URL & Authentication')}
        </h2>
        <div className='grid gap-3'>
          {API_PROTOCOL_MATRIX.map((row) => {
            const url = row.baseUrl(props.baseUrl)
            return (
              <Card key={row.id} size='sm'>
                <CardHeader className='gap-1.5'>
                  <div className='flex flex-wrap items-center justify-between gap-2'>
                    <CardTitle className='text-sm font-semibold'>
                      {pickDocText(row.protocol, lang)}
                    </CardTitle>
                    <Button
                      type='button'
                      variant='ghost'
                      size='xs'
                      onClick={() => props.onSelectPage(row.targetPage)}
                    >
                      <span>{t('View example')}</span>
                      <ArrowRight aria-hidden='true' className='size-3' />
                    </Button>
                  </div>
                  <CardDescription className='space-y-1.5'>
                    <div className='bg-muted/50 flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 font-mono text-xs'>
                      <code className='text-foreground truncate'>{url}</code>
                      <CopyButton
                        value={url}
                        size='icon'
                        className='size-6'
                        iconClassName='size-3.5'
                        tooltip={t('Copy Base URL')}
                      />
                    </div>
                    <div className='flex flex-wrap items-center gap-2 text-xs'>
                      <code className='bg-muted rounded px-1.5 py-0.5 font-mono'>
                        {row.authHeader}
                      </code>
                      {row.extraHeader && (
                        <code className='bg-muted rounded px-1.5 py-0.5 font-mono'>
                          {row.extraHeader}
                        </code>
                      )}
                    </div>
                  </CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </section>

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('AI Model API Endpoints')}
        </h2>
        <div className='rounded-xl border'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('Endpoint')}</TableHead>
                <TableHead>{t('Method & Path')}</TableHead>
                <TableHead>{t('Description')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {endpointItems.map((item) => {
                const spec = API_ENDPOINTS[item.id as ApiEndpointPageId]
                return (
                  <TableRow key={item.id}>
                    <TableCell>
                      <button
                        type='button'
                        onClick={() => props.onSelectPage(item.id)}
                        className='text-primary font-medium hover:underline'
                      >
                        {t(item.titleKey)}
                      </button>
                    </TableCell>
                    <TableCell>
                      <div className='flex items-center gap-2'>
                        <DocsMethodBadge method={spec.method} compact />
                        <code className='font-mono text-xs'>{spec.path}</code>
                      </div>
                    </TableCell>
                    <TableCell className='text-muted-foreground whitespace-normal'>
                      {pickDocText(item.summary, lang)}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Common Error Codes')}
        </h2>
        <div className='rounded-xl border'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('HTTP Status')}</TableHead>
                <TableHead>{t('Cause')}</TableHead>
                <TableHead>{t('How to Resolve')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {API_ERROR_CODES.map((row) => (
                <TableRow key={row.status}>
                  <TableCell>
                    <Badge variant='outline' className='font-mono text-xs'>
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className='whitespace-normal'>
                    {pickDocText(row.meaning, lang)}
                  </TableCell>
                  <TableCell className='text-muted-foreground whitespace-normal'>
                    {pickDocText(row.resolution, lang)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <CodeBlock
          code={API_ERROR_SAMPLE_JSON}
          language='json'
          title={t('Error Response Sample')}
          showToolbar
          enableCollapse={false}
          className='my-0'
        >
          <CodeBlockCopyButton />
        </CodeBlock>
      </section>
    </article>
  )
}

interface ApiEndpointViewProps {
  endpointId: ApiEndpointPageId
  baseUrl: string
  codeLanguage: DocCodeLanguage
  onCodeLanguageChange: (language: DocCodeLanguage) => void
}

export function ApiEndpointView(props: ApiEndpointViewProps) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language
  const spec = API_ENDPOINTS[props.endpointId]

  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    spec.responseSamples[0]?.id ?? ''
  )

  const activeSample =
    spec.responseSamples.find((sample) => sample.id === selectedSampleId) ??
    spec.responseSamples[0]

  const fullEndpointUrl =
    spec.method === 'WSS'
      ? `${toWebSocketBaseUrl(props.baseUrl)}${spec.path}`
      : `${props.baseUrl}${spec.path}`

  return (
    <article className='space-y-8'>
      <header className='space-y-3'>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='text-primary text-xs font-semibold tracking-wider uppercase'>
            {t('API Integration')}
          </span>
          <Badge variant='secondary' className='text-xs'>
            {pickDocText(spec.protocol, lang)}
          </Badge>
        </div>

        <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
          {t(spec.titleKey)}
        </h1>

        <p className='text-muted-foreground text-sm leading-relaxed sm:text-base'>
          {pickDocText(spec.description, lang)}
        </p>

        <div className='bg-muted/40 flex items-center justify-between gap-2 rounded-xl border px-3 py-2'>
          <div className='flex min-w-0 items-center gap-2.5'>
            <DocsMethodBadge method={spec.method} />
            <code className='truncate font-mono text-xs sm:text-sm'>
              {fullEndpointUrl}
            </code>
          </div>
          <CopyButton
            value={fullEndpointUrl}
            size='icon'
            className='size-7'
            iconClassName='size-3.5'
            tooltip={t('Copy endpoint URL')}
          />
        </div>
      </header>

      {spec.callout && <DocsCallout callout={spec.callout} />}

      {spec.secondaryEndpoints && spec.secondaryEndpoints.length > 0 && (
        <section className='space-y-2.5'>
          <h2 className='text-base font-semibold tracking-tight'>
            {t('Related Endpoints')}
          </h2>
          <div className='space-y-2'>
            {spec.secondaryEndpoints.map((ep) => (
              <div
                key={ep.path}
                className='bg-card flex flex-col gap-1 rounded-lg border px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between'
              >
                <div className='flex items-center gap-2'>
                  <DocsMethodBadge method={ep.method} compact />
                  <code className='font-mono text-xs'>{ep.path}</code>
                </div>
                <span className='text-muted-foreground text-xs'>
                  {pickDocText(ep.description, lang)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Request Headers')}
        </h2>
        <div className='rounded-xl border'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('Header')}</TableHead>
                <TableHead>{t('Required')}</TableHead>
                <TableHead>{t('Example Value')}</TableHead>
                <TableHead>{t('Description')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {spec.headers.map((header) => (
                <TableRow key={header.name}>
                  <TableCell>
                    <code className='font-mono text-xs'>{header.name}</code>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={header.required ? 'default' : 'outline'}
                      className='text-[11px]'
                    >
                      {header.required ? t('Required') : t('Optional')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <code className='bg-muted rounded px-1.5 py-0.5 font-mono text-xs'>
                      {header.value}
                    </code>
                  </TableCell>
                  <TableCell className='text-muted-foreground whitespace-normal'>
                    {pickDocText(header.description, lang)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      {spec.parameters.length > 0 && (
        <section className='space-y-3'>
          <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
            {t('Request Parameters')}
          </h2>
          <div className='rounded-xl border'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('Parameter')}</TableHead>
                  <TableHead>{t('Type')}</TableHead>
                  <TableHead>{t('Required')}</TableHead>
                  <TableHead>{t('Description')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {spec.parameters.map((param) => (
                  <TableRow key={param.name}>
                    <TableCell>
                      <code className='font-mono text-xs'>{param.name}</code>
                    </TableCell>
                    <TableCell>
                      <code className='text-muted-foreground font-mono text-xs'>
                        {param.type}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={param.required ? 'default' : 'outline'}
                        className='text-[11px]'
                      >
                        {param.required ? t('Required') : t('Optional')}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-muted-foreground whitespace-normal'>
                      {pickDocText(param.description, lang)}
                      {param.defaultValue && (
                        <span className='ml-1.5 text-xs'>
                          ({t('Default')}:{' '}
                          <code className='bg-muted rounded px-1 py-0.5 font-mono'>
                            {param.defaultValue}
                          </code>
                          )
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      )}

      <section className='space-y-3'>
        <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
          {t('Code Examples')}
        </h2>
        <DocsCodeTabs
          endpointId={props.endpointId}
          baseUrl={props.baseUrl}
          language={props.codeLanguage}
          onLanguageChange={props.onCodeLanguageChange}
        />
      </section>

      {activeSample && (
        <section className='space-y-3'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
              {t('Response Sample')}
            </h2>
            {spec.responseSamples.length > 1 && (
              <Tabs
                value={activeSample.id}
                onValueChange={(value) => setSelectedSampleId(String(value))}
              >
                <TabsList className='bg-muted/60 h-8 p-0.5'>
                  {spec.responseSamples.map((sample) => (
                    <TabsTrigger
                      key={sample.id}
                      value={sample.id}
                      className='h-7 px-2.5 text-xs'
                    >
                      {pickDocText(sample.label, lang)}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            )}
          </div>

          <CodeBlock
            code={activeSample.code}
            language={activeSample.language}
            title={pickDocText(activeSample.label, lang)}
            showToolbar
            enableCollapse={false}
            className='my-0'
          >
            <CodeBlockCopyButton />
          </CodeBlock>
        </section>
      )}
    </article>
  )
}
