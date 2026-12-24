import { useRef, useState } from 'react'
import { ApiError, saveSection, type FieldErrors } from '../api'
import { FieldList } from './FieldInput'
import type { Section, Values } from './schema'
import { Versions } from './Versions'

const STATUS_TEXT = {
  idle: 'O‘zgarish yo‘q',
  saving: 'Saqlanyapti…',
  saved: 'Saqlandi, saytda ko‘rinadi',
  restored: 'Avvalgi holat qaytarildi, saytda ko‘rinadi',
}

type Props = {
  section: Section
  token: string
  saved: Values
  draft: Values | undefined
  onDraft: (draft: Values | undefined) => void
  onSaved: (values: Values) => void
  onError: (reason: unknown) => void
}

export function SectionEditor({ section, token, saved, draft, onDraft, onSaved, onError }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'restored'>('idle')
  const [showVersions, setShowVersions] = useState(false)
  const editor = useRef<HTMLDivElement>(null)
  const errorCount = Object.keys(errors).length

  async function save() {
    if (!draft) return
    setStatus('saving')
    try {
      onSaved(await saveSection(token, section.key, draft))
      setErrors({})
      setStatus('saved')
    } catch (reason) {
      setStatus('idle')
      if (reason instanceof ApiError && Object.keys(reason.fields).length) {
        setErrors(reason.fields)
        requestAnimationFrame(() =>
          editor.current?.querySelector('.field-error')?.parentElement?.scrollIntoView({ block: 'center' }),
        )
      } else onError(reason)
    }
  }

  return (
    <div ref={editor}>
      <div className="section-head">
        <h1>{section.label}</h1>
        <button
          type="button"
          className="btn line small"
          aria-expanded={showVersions}
          onClick={() => setShowVersions(!showVersions)}
        >
          Avvalgi holatlar
        </button>
      </div>
      {showVersions &&
        (draft ? (
          <p className="versions soft">
            Avval o‘zgarishni saqlang yoki bekor qiling, keyin avvalgi holatni tanlaysiz.
          </p>
        ) : (
          <Versions
            section={section}
            token={token}
            current={saved}
            onRestored={(values) => {
              onSaved(values)
              setErrors({})
              setShowVersions(false)
              setStatus('restored')
            }}
            onError={onError}
          />
        ))}
      <div className="editor">
        {/* Saqlanayotganda yozilgan harf yo‘qolmasligi uchun maydonlar vaqtincha yopiladi. */}
        <fieldset className="all" disabled={status === 'saving'}>
          <FieldList
            fields={section.fields}
            values={draft ?? saved}
            onChange={(values) => {
              onDraft(values)
              setErrors({})
              setStatus('idle')
            }}
            path=""
            errors={errors}
            token={token}
          />
        </fieldset>
      </div>
      <div className="save-bar">
        <p role="status" className={errorCount ? 'bad' : undefined}>
          {errorCount
            ? `Saqlanmadi: ${errorCount} ta maydonni to‘g‘rilang`
            : draft
              ? 'Saqlanmagan o‘zgarish bor'
              : STATUS_TEXT[status]}
        </p>
        {draft && (
          <button
            type="button"
            className="btn line small"
            disabled={status === 'saving'}
            onClick={() => {
              onDraft(undefined)
              setErrors({})
            }}
          >
            Bekor qilish
          </button>
        )}
        <button type="button" className="btn small" disabled={!draft || status === 'saving'} onClick={save}>
          {status === 'saving' ? 'Saqlanyapti…' : 'Saqlash'}
        </button>
      </div>
    </div>
  )
}
