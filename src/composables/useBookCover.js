export function coverUrl(cover) {
  if (!cover) return import.meta.env.BASE_URL + 'covers/default.svg'
  return cover.startsWith('/')
    ? import.meta.env.BASE_URL + cover.slice(1)
    : cover
}

export function handleCoverError(event) {
  const img = event.currentTarget
  img.onerror = null
  img.src = import.meta.env.BASE_URL + 'covers/default.svg'
}
