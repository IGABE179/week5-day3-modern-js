// Week 5 · Day 3 · Refactor to modern JavaScript: Parts 1 and 2
// Run with: node day3.js

// ===================== Part 1 · Destructuring =====================
console.log("=== Part 1 · Destructuring ===")

// 1.1 Array destructuring
const rgb = [255, 128, 0]
const [red, green, blue] = rgb
console.log("1.1 red, green, blue:", red, green, blue)

// 1.2 Top three + rest
const [first, second, third, ...others] = ["gold", "silver", "bronze", "4th", "5th"]
console.log("1.2 podium:", first, second, third, "| others:", others)

// 1.3 Rename, nested and default
const movie = { title: "Inkotanyi", year: 2023, rating: { imdb: 8.1 } }
const {
  title,
  year: releaseYear,
  rating: { imdb },
  director = "Unknown",
} = movie
console.log("1.3", { title, releaseYear, imdb, director })

// 1.4 Parameter destructuring with a default
const describePlace = ({ name, district, population = "unknown" }) =>
  `${name} is in ${district} district (population: ${population}).`
console.log("1.4", describePlace({ name: "Kimironko", district: "Gasabo" }))
console.log("   ", describePlace({ name: "Nyamirambo", district: "Nyarugenge", population: "60,000" }))

// 1.5 Object.entries + destructuring in for...of
const scores = { html: 90, css: 85, js: 78 }
console.log("1.5 scores:")
for (const [subject, score] of Object.entries(scores)) {
  console.log(`    ${subject}: ${score}`)
}

// 1.6 Swap with destructuring
let a = "left"
let b = "right"
;[a, b] = [b, a]
console.log("1.6 after swap:", a, b)

// ===================== Part 2 · Spread / rest =====================
console.log("\n=== Part 2 · Spread and rest ===")

// 2.1 Merge two arrays and remove duplicates
const morning = ["HTML", "CSS", "JavaScript"]
const afternoon = ["JavaScript", "React", "CSS"]
console.log("2.1 merged unique:", [...new Set([...morning, ...afternoon])])

// 2.2 Merge objects: user preferences win (later spread wins)
const defaults = { theme: "light", lang: "en", pageSize: 10 }
const userPrefs = { theme: "dark", lang: "rw" }
console.log("2.2 settings:", { ...defaults, ...userPrefs })

// 2.3 Remove password without delete (rest in destructuring)
const user = { name: "Olga", email: "olga@example.com", password: "secret123" }
const { password, ...safeUser } = user
console.log("2.3 safe user:", safeUser, "| password was removed:", password !== undefined && !("password" in safeUser))

// 2.4 Immutable task helpers, one line each
const addTask = (tasks, text) => [...tasks, { id: Date.now(), text, done: false }]
const removeTask = (tasks, id) => tasks.filter((task) => task.id !== id)
const toggleTask = (tasks, id) => tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
const renameTask = (tasks, id, text) => tasks.map((task) => (task.id === id ? { ...task, text } : task))

const tasks = [
  { id: 1, text: "Read about destructuring", done: false },
  { id: 2, text: "Practise spread", done: true },
]
const ORIGINAL = JSON.stringify(tasks)
console.log("2.4 add:", addTask(tasks, "Push day 3").map(({ text }) => text))
console.log("    remove 1:", removeTask(tasks, 1).map(({ id }) => id))
console.log("    toggle 1:", toggleTask(tasks, 1)[0].done)
console.log("    rename 2:", renameTask(tasks, 2, "Practise spread and rest")[1].text)
console.log("    original unchanged:", JSON.stringify(tasks) === ORIGINAL)

// 2.5 average(...nums) with rest parameters
const average = (...nums) => (nums.length === 0 ? 0 : nums.reduce((sum, n) => sum + n, 0) / nums.length)
console.log("2.5 average(80, 90, 100):", average(80, 90, 100))

// Self-check 2: rename title to heading with a default
const { title: heading = "Untitled" } = {}
console.log("\nSelf-check 2:", heading)