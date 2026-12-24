import { beforeEach, expect, it, vi } from 'vitest'
import { prepareImage } from './prepare-image'

const file = new File(['rasm'], 'a.jpg')
const drawImage = vi.fn()
let result: Blob | null

/** jsdom rasm chiza olmaydi, shuning uchun brauzerning rasm funksiyalari o‘rniga soxtasi. */
function photo(width: number, height: number) {
  const bitmap = { width, height, close: vi.fn() }
  vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue(bitmap))
  return bitmap
}

beforeEach(() => {
  drawImage.mockReset()
  result = new Blob(['tayyor'], { type: 'image/webp' })
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((done) => done(result))
})

it.each([
  ['yotiq katta', 3600, 1800, 1800, 900],
  ['tik katta', 3000, 4000, 1350, 1800],
  ['chegaradagi', 1800, 1200, 1800, 1200],
  ['kichik (kattalashtirilmaydi)', 640, 480, 640, 480],
])('%s rasm: %dx%d dan %dx%d', async (_, width, height, newWidth, newHeight) => {
  const bitmap = photo(width, height)
  expect(await prepareImage(file)).toBe(result)
  expect(drawImage).toHaveBeenCalledWith(bitmap, 0, 0, newWidth, newHeight)
  expect(HTMLCanvasElement.prototype.toBlob).toHaveBeenCalledWith(expect.any(Function), 'image/webp', 0.88)
  expect(bitmap.close).toHaveBeenCalledOnce()
})

it('rasm bo‘lmagan fayl xato beradi', async () => {
  vi.stubGlobal('createImageBitmap', vi.fn().mockRejectedValue(new Error('rasm emas')))
  await expect(prepareImage(file)).rejects.toThrow('rasm emas')
})

it('brauzer rasmni yoza olmasa, xato beradi', async () => {
  photo(10, 10)
  result = null
  await expect(prepareImage(file)).rejects.toThrow('Rasm tayyorlanmadi')
})
