import { createClient } from '@sanity/client'

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'missing'
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production'

export const client = createClient({
  projectId,
  dataset,
  apiVersion: import.meta.env.PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
})

export function urlFor(image: { _id?: string; url?: string }) {
  if (!image) return ''
  if (image.url) return image.url
  const id = image._id || ''
  const [, assetId, dimensions, format] = id.split('-')
  if (!assetId || !dimensions || !format) return ''
  return `https://cdn.sanity.io/images/${import.meta.env.PUBLIC_SANITY_PROJECT_ID}/${import.meta.env.PUBLIC_SANITY_DATASET || 'production'}/${assetId}-${dimensions}.${format}`
}
