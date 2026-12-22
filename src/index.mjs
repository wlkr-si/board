const cache = 'public, max-age=0, must-revalidate'

const wantsMarkdown = (accept) => {
  const types = accept.split(',').map((part) => part.trim().split(';')[0])
  const markdown = types.findIndex((type) => type === 'text/markdown' || type === 'text/plain')
  const page = types.indexOf('text/html')
  return markdown >= 0 && (page < 0 || markdown < page)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/health') return Response.json({ ok: true })
    if (url.pathname !== '/') return env.ASSETS.fetch(request)
    const markdown = wantsMarkdown(request.headers.get('Accept') ?? '')
    const asset = await env.ASSETS.fetch(markdown ? new Request(new URL('/guide.md', url), request) : request)
    const response = new Response(asset.body, asset)
    response.headers.set('Vary', 'Accept')
    response.headers.set('Cache-Control', cache)
    return response
  },
}
