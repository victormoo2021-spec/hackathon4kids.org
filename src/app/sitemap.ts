import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/courses', '/members', '/about', '/competition'].map((p) => ({ url: `https://hackathon4kids.org${p}` }))
}
