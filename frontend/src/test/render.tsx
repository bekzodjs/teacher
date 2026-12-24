import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import type { Content } from '../content'
import { ContentProvider } from '../content-context'
import { LanguageProvider, type Lang } from '../i18n'
import { makeContent } from './content'

/** Komponentni sayt ma’lumoti va tili bilan chizadi. */
export function renderSite(element: ReactElement, content: Content = makeContent(), lang: Lang = 'uz') {
  return render(
    <LanguageProvider initial={lang}>
      <ContentProvider initial={content}>{element}</ContentProvider>
    </LanguageProvider>,
  )
}
