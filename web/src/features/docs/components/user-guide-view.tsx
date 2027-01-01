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
import { Link } from '@tanstack/react-router'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { USER_GUIDE_PAGES } from '../data/user-guide'
import { pickDocText } from '../lib/localize'
import type { DocPageId, UserGuidePageId } from '../types'
import { DocsCallout } from './docs-callout'

interface UserGuideViewProps {
  pageId: UserGuidePageId
  onSelectPage: (pageId: DocPageId) => void
}

export function UserGuideView(props: UserGuideViewProps) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language
  const page = USER_GUIDE_PAGES[props.pageId]

  return (
    <article className='space-y-8'>
      <header className='space-y-2'>
        <p className='text-primary text-xs font-semibold tracking-wider uppercase'>
          {t('User Guide')}
        </p>
        <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
          {t(page.titleKey)}
        </h1>
        <p className='text-muted-foreground text-sm leading-relaxed sm:text-base'>
          {pickDocText(page.subtitle, lang)}
        </p>
      </header>

      {page.sections.map((section) => (
        <section key={section.id} className='space-y-4'>
          <div className='space-y-1'>
            <h2 className='text-lg font-semibold tracking-tight sm:text-xl'>
              {pickDocText(section.title, lang)}
            </h2>
            {section.description && (
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {pickDocText(section.description, lang)}
              </p>
            )}
          </div>

          {section.steps && section.steps.length > 0 && (
            <ol className='grid gap-3 sm:grid-cols-2'>
              {section.steps.map((step) => (
                <li key={step.id}>
                  <Card size='sm' className='h-full'>
                    <CardHeader>
                      <CardTitle className='text-sm font-semibold'>
                        {pickDocText(step.title, lang)}
                      </CardTitle>
                      <CardDescription className='text-xs leading-relaxed sm:text-sm'>
                        {pickDocText(step.description, lang)}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ol>
          )}

          {section.cards && section.cards.length > 0 && (
            <div className='grid gap-4 md:grid-cols-2'>
              {section.cards.map((card) => (
                <Card key={card.id} size='sm' className='flex flex-col'>
                  <CardHeader>
                    <CardTitle className='text-base font-semibold'>
                      {pickDocText(card.title, lang)}
                    </CardTitle>
                    <CardDescription className='leading-relaxed'>
                      {pickDocText(card.description, lang)}
                    </CardDescription>
                  </CardHeader>

                  {(card.bullets || card.href || card.docPageId) && (
                    <CardContent className='mt-auto space-y-3 pt-0'>
                      {card.bullets && card.bullets.length > 0 && (
                        <ul className='text-muted-foreground space-y-1.5 text-xs leading-relaxed'>
                          {card.bullets.map((bullet) => (
                            <li
                              key={bullet.en}
                              className='flex items-start gap-2'
                            >
                              <CheckCircle2
                                aria-hidden='true'
                                className='text-primary mt-0.5 size-3.5 shrink-0'
                              />
                              <span>{pickDocText(bullet, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {card.href && card.hrefLabelKey && (
                        <Button
                          variant='outline'
                          size='sm'
                          render={<Link to={card.href} />}
                        >
                          <span>{t(card.hrefLabelKey)}</span>
                          <ArrowRight aria-hidden='true' className='size-3.5' />
                        </Button>
                      )}

                      {card.docPageId && card.hrefLabelKey && (
                        <Button
                          type='button'
                          variant='outline'
                          size='sm'
                          onClick={() => {
                            if (card.docPageId) {
                              props.onSelectPage(card.docPageId)
                            }
                          }}
                        >
                          <span>{t(card.hrefLabelKey)}</span>
                          <ArrowRight aria-hidden='true' className='size-3.5' />
                        </Button>
                      )}
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          )}

          {section.callout && <DocsCallout callout={section.callout} />}
        </section>
      ))}
    </article>
  )
}
