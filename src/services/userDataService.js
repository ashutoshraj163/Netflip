// Simple localStorage-backed user data service for bookmarks and watch history
const BOOKMARKS_KEY = 'netflip_bookmarks'
const HISTORY_KEY = 'netflip_history'
const MAX_HISTORY = 50

const safeParse = (v) => {
  try {
    return v ? JSON.parse(v) : null
  } catch (e) {
    return null
  }
}

const read = (key) => {
  return safeParse(localStorage.getItem(key)) || []
}

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const getId = (movie) => movie?.id || movie?.publicId || movie?._id || null

const isBookmarked = (movieOrId) => {
  const id = typeof movieOrId === 'string' ? movieOrId : getId(movieOrId)
  if (!id) return false
  const list = read(BOOKMARKS_KEY)
  return list.some((m) => getId(m) === id)
}

const getBookmarks = () => read(BOOKMARKS_KEY)

const toggleBookmark = (movie) => {
  const id = getId(movie)
  if (!id) return false
  const list = read(BOOKMARKS_KEY)
  const idx = list.findIndex((m) => getId(m) === id)
  if (idx >= 0) {
    // remove
    list.splice(idx, 1)
    write(BOOKMARKS_KEY, list)
    return false
  } else {
    const item = { id, title: movie.title || '', publicId: movie.publicId || null, addedAt: Date.now() }
    list.unshift(item)
    write(BOOKMARKS_KEY, list)
    return true
  }
}

const clearBookmarks = () => write(BOOKMARKS_KEY, [])

const recordWatch = (movie, position = 0) => {
  const id = getId(movie)
  if (!id) return null
  const list = read(HISTORY_KEY)
  const now = Date.now()
  const item = { id, title: movie.title || '', publicId: movie.publicId || null, watchedAt: now, position: Number(position) || 0 }

  const existingIndex = list.findIndex((m) => m.id === id)
  if (existingIndex >= 0) {
    list.splice(existingIndex, 1)
  }
  list.unshift(item)
  if (list.length > MAX_HISTORY) list.length = MAX_HISTORY
  write(HISTORY_KEY, list)
  return item
}

const updateLastPosition = (movie, position = 0) => {
  const id = getId(movie)
  if (!id) return null
  const list = read(HISTORY_KEY)
  const idx = list.findIndex((m) => m.id === id)
  const now = Date.now()
  if (idx >= 0) {
    list[idx].position = Number(position) || 0
    list[idx].watchedAt = now
    // move to front
    const [entry] = list.splice(idx, 1)
    list.unshift(entry)
    write(HISTORY_KEY, list)
    return entry
  }
  // if not in history yet, record it
  return recordWatch(movie, position)
}

const getHistory = () => read(HISTORY_KEY)

const clearHistory = () => write(HISTORY_KEY, [])

export default {
  isBookmarked,
  toggleBookmark,
  getBookmarks,
  clearBookmarks,
  recordWatch,
  updateLastPosition,
  getHistory,
  clearHistory,
}
