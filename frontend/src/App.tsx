import { useState } from 'react'
import { About } from './components/About'
import { Certificates } from './components/Certificates'
import { Contact } from './components/Contact'
import { DocumentDialog } from './components/DocumentDialog'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { ExtraSections } from './components/ExtraSections'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MethodPage } from './components/MethodPage'
import { Methods } from './components/Methods'
import { ReviewPage } from './components/ReviewPage'
import { Reviews } from './components/Reviews'
import { Scores } from './components/Scores'
import { SubjectPage } from './components/SubjectPage'
import type { Content, Picture } from './content'
import { ContentProvider, useContent } from './content-context'
import { LanguageProvider, useLanguage, type Lang } from './i18n'
import { findPage } from './pages'

type Props = { content: Content | null; lang: Lang; page?: string | null }

/** `content` bo‘lmasa, sahifa ma’lumotni serverdan o‘zi so‘raydi. */
export default function App({ content, lang, page }: Props) {
  return (
    <LanguageProvider initial={lang} page={page}>
      <ContentProvider initial={content}>
        <Header />
        <Page />
        <Footer />
      </ContentProvider>
    </LanguageProvider>
  )
}

function Page() {
  const content = useContent()
  const { page } = useLanguage()
  const [picture, setPicture] = useState<Picture | null>(null)
  const found = findPage(content, page)

  // `key`: bir sahifadan boshqasiga o‘tilganda jonli misol boshidan boshlanadi.
  if (found?.kind === 'fan') return <SubjectPage key={page} subject={found.item} />
  if (found?.kind === 'metod') return <MethodPage key={page} method={found.item} />
  if (found) return <ReviewPage />
  return (
    <>
      <main id="bosh">
        <Hero />
        <About onOpen={setPicture} />
        <Methods />
        <Scores onOpen={setPicture} />
        <Reviews />
        <Education onOpen={setPicture} />
        <Experience />
        <Certificates onOpen={setPicture} />
        <ExtraSections onOpen={setPicture} />
        <Contact />
      </main>
      {picture && <DocumentDialog {...picture} onClose={() => setPicture(null)} />}
    </>
  )
}
