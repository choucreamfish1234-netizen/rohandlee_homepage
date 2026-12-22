import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: ['https://lawfirmrohandlee.com/sitemap.xml', 'https://lawfirmrohandlee.com/image-sitemap.xml'],
  }
}
