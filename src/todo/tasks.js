// Pure, immutable task helpers: each returns a NEW array
export const addTask = (tasks, text) => [...tasks, { id: Date.now(), text, done: false }]
export const removeTask = (tasks, id) => tasks.filter((task) => task.id !== id)
export const toggleTask = (tasks, id) => tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
export const renameTask = (tasks, id, text) => tasks.map((task) => (task.id === id ? { ...task, text } : task))