import images from '@/data/case-images.json'
import { IMAGE_POOLS } from '@/data/random-images'

const manifest: Record<string, { src: string; alt: string; original?: string }> = images
export const absoluteCaseImage = (src: string) => src.startsWith('/') ? `https://lawfirmrohandlee.com${src}` : src
export function assignedCaseImage(slug: string) { return manifest[slug] }
const sharedPlaceholder = '/renewal/assets/green-centers/support.webp'
// A stable rotation of existing editorial legal photos. Sequentially added records
// receive different thumbnails; administrator-selected images always take precedence.
const defaultCasePhotos: readonly string[] = [
  ...IMAGE_POOLS.legal.slice(0, 10),
  '/renewal/assets/green-centers/warrant.webp',
  '/renewal/assets/green-centers/sexual-offense.webp',
  '/renewal/assets/green-centers/assault.webp',
  ...IMAGE_POOLS.legal.slice(10),
]

export function withAssignedCaseImage<T extends { slug: string; image_url: string; id?: number; sort_order?: number }>(c: T): T {
  const image = manifest[c.slug]
  if (image) {
    // Keep deliberate future image changes made in the existing editor.
    if (image.original && c.image_url !== image.original) return c
    return { ...c, image_url: image.src }
  }
  if (c.image_url && c.image_url !== sharedPlaceholder) return c
  const stableIndex = typeof c.id === 'number' && Number.isFinite(c.id) ? c.id
    : typeof c.sort_order === 'number' && Number.isFinite(c.sort_order) ? c.sort_order
    : Array.from(c.slug).reduce((sum, ch) => (Math.imul(sum, 31) + ch.charCodeAt(0)) >>> 0, 0)
  const index = Math.abs(Math.trunc(stableIndex)) % defaultCasePhotos.length
  return { ...c, image_url: defaultCasePhotos[index] }
}
