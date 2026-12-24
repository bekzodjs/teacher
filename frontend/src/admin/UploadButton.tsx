import { useEffect, useRef, useState } from 'react'
import { ApiError, uploadFile } from '../api'
import { prepareImage } from './prepare-image'

type Props = {
  kind: 'image' | 'pdf'
  label: string
  token: string
  onUploaded: (url: string) => void
}

export function UploadButton({ kind, label, token, onUploaded }: Props) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // Fayl yuborilayotganda boshqa maydonlar ham yoziladi: oxirgi chizilgan funksiya chaqirilmasa, ular o‘chib ketardi.
  const latest = useRef(onUploaded)
  useEffect(() => {
    latest.current = onUploaded
  })

  async function upload(input: HTMLInputElement) {
    const file = input.files?.[0]
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const blob = kind === 'image' ? await prepareImage(file) : file
      const url = await uploadFile(token, blob)
      latest.current(url)
    } catch (reason) {
      setError(uploadError(reason, kind))
    } finally {
      setBusy(false)
      // Xuddi shu faylni yana tanlash mumkin bo‘lsin.
      input.value = ''
    }
  }

  return (
    <div>
      <label className={busy ? 'btn line small busy' : 'btn line small'}>
        {busy ? 'Yuklanyapti…' : label}
        <input
          type="file"
          className="hidden-file"
          accept={kind === 'image' ? 'image/*' : 'application/pdf'}
          disabled={busy}
          onChange={(event) => upload(event.target)}
        />
      </label>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function uploadError(reason: unknown, kind: Props['kind']) {
  if (!(reason instanceof ApiError))
    return kind === 'image'
      ? 'Bu rasmni ochib bo‘lmadi. JPG, PNG yoki WebP tanlang.'
      : 'Fayl yuklanmadi. Internetni tekshirib, qayta urinib ko‘ring.'
  if (reason.status === 413) return 'Fayl 10 MB dan katta. Kichikrog‘ini tanlang.'
  if (reason.status === 400) return kind === 'image' ? 'JPG, PNG yoki WebP tanlang.' : 'PDF fayl tanlang.'
  if (reason.status === 401) return 'Kirish vaqti tugagan. Qaytadan kiring.'
  return 'Fayl yuklanmadi. Birozdan keyin qayta urinib ko‘ring.'
}
