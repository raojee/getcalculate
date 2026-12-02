import { createMiddleware, createStart } from '@tanstack/react-start'

/**
 * Global SEO & HTTP Normalization Request Middleware
 * - Enforces permanent 301 redirects for trailing slashes (/algebra/ -> /algebra)
 *   instead of router-level temporary 307 redirects so link equity consolidates.
 * - Ensures HTML SSR responses carry explicit Cache-Control headers.
 */
const seoRequestMiddleware = createMiddleware({ type: 'request' }).server(
  async ({ request, pathname, next }) => {
    if (
      pathname.length > 1 &&
      pathname.endsWith('/') &&
      !pathname.startsWith('/_serverFn') &&
      !pathname.startsWith('/api/')
    ) {
      const url = new URL(request.url)
      const cleanPath = pathname.replace(/\/+$/, '') || '/'
      return new Response(null, {
        status: 301,
        headers: {
          Location: `${cleanPath}${url.search}`,
          'Cache-Control': 'public, max-age=3600',
        },
      })
    }

    const result = await next()
    const contentType = result.response.headers.get('content-type') || ''
    if (contentType.includes('text/html') && !result.response.headers.has('cache-control')) {
      result.response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate')
    }
    return result
  },
)

export const startInstance = createStart(() => ({
  requestMiddleware: [seoRequestMiddleware],
}))
