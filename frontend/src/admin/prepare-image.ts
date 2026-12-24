const MAX_SIDE = 1800

/**
 * Telefondagi katta suratni kichraytiradi, shunda sayt tez ochiladi.
 * Qayta chizilgani uchun suratga yozilgan joylashuv (GPS) ham o‘chadi.
 */
export async function prepareImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Rasm tayyorlanmadi'))), 'image/webp', 0.88),
  )
}
