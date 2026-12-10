import { loadTasks, saveTasks } from "./storage.js"
import { addTask, removeTask, toggleTask } from "./tasks.js"

// State -> render: every change creates a new array, saves it, and re-renders
export function startTodoApp({ form, input, list, counter }) {
  let tasks = loadTasks()

  function update(nextTasks) {
    tasks = nextTasks
    saveTasks(tasks)
    render()
  }

  function render() {
    // Built with createElement + textContent because task text is typed by the user
    list.replaceChildren(
      ...tasks.map(({ id, text, done }) => {
        const li = document.createElement("li")
        li.className = "flex items-center gap-3 rounded-lg bg-slate-50 p-2"
        li.dataset.id = id

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = done
        checkbox.dataset.action = "toggle"
        checkbox.setAttribute("aria-label", `Mark "${text}" as done`)

        const span = document.createElement("span")
        span.className = done ? "flex-1 text-slate-400 line-through" : "flex-1"
        span.textContent = text

        const remove = document.createElement("button")
        remove.type = "button"
        remove.className = "text-sm text-red-600 hover:underline"
        remove.dataset.action = "remove"
        remove.textContent = "Delete"

        li.append(checkbox, span, remove)
        return li
      }),
    )

    const remaining = tasks.filter(({ done }) => !done).length
    counter.textContent =
      tasks.length === 0 ? "No tasks yet." : `${remaining} of ${tasks.length} task${tasks.length === 1 ? "" : "s"} left`
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const text = input.value.trim()
    if (!text) return
    update(addTask(tasks, text))
    input.value = ""
  })

  // Event delegation: one listener for every checkbox and delete button
  list.addEventListener("click", (event) => {
    const li = event.target.closest("li[data-id]")
    if (!li) return
    const id = Number(li.dataset.id)
    const { action } = event.target.dataset
    if (action === "toggle") update(toggleTask(tasks, id))
    if (action === "remove") update(removeTask(tasks, id))
  })

  render()
}