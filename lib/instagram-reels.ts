const instagramHosts = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
])

export function parseInstagramReelUrl(value: string) {
  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    return null
  }

  if (
    url.protocol !== 'https:' ||
    !instagramHosts.has(url.hostname.toLowerCase()) ||
    url.username ||
    url.password ||
    url.port
  ) {
    return null
  }

  const match = url.pathname.match(/^\/(?:reel|reels)\/([A-Za-z0-9_-]+)\/?$/)
  if (!match) return null

  const shortcode = match[1]
  return {
    shortcode,
    url: `https://www.instagram.com/reel/${shortcode}/`,
  }
}
