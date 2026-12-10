// All localStorage code lives here, so the rest of the app never touches storage directly
const KEY = "week5-todos"

export function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(KEY, JSON.stringify(tasks))
}