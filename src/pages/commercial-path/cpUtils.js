/** Shared helpers for Commercial Path educational routes (non-component). */

export function resourceHref(item) {
  if (!item) return '/commercial-path'
  return item.kind === 'article'
    ? `/commercial-path/articles/${item.slug}`
    : `/commercial-path/exercises/${item.slug}`
}
