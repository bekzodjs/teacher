/** backend/src/images/small-images.ts dagi bilan bir xil. */
const WIDTHS = [160, 320, 480, 800, 1200, 1600]

/** Bosh sahifadagi portretning ekrandagi kengligi. */
export const PORTRAIT_SIZES = '(max-width: 899px) 80vw, 480px'

/** Saytning o‘zida turgan rasmning kichraytirilgan nusxalari: brauzer ekranga mosini tanlaydi. */
export const srcSetOf = (src: string) =>
  /^\/(images|uploads)\/[^?]+\.(jpe?g|png|webp)$/i.test(src)
    ? WIDTHS.map((width) => `${encodeURI(src)}?w=${width} ${width}w`).join(', ')
    : undefined
