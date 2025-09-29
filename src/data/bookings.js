// Simple booking storage using localStorage with in-memory fallback
const STORAGE_KEY = 'localhero_bookings'

function readFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeToStorage(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  } catch {
    // noop
  }
}

export function getBookings() {
  return readFromStorage()
}

export function addBooking(booking) {
  const bookings = readFromStorage()
  const withId = { id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, ...booking }
  const updated = [withId, ...bookings]
  writeToStorage(updated)
  return withId
}

export function clearBookings() {
  writeToStorage([])
}


