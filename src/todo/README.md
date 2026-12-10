# Refactor to Modern JavaScript

Week 5 · Day 3 classwork (SheCanCode): destructuring, spread/rest, template literals and ES modules.

## Structure

- `day3.js` · Parts 1 and 2 (destructuring and spread/rest drills). Run with `node day3.js`.
- `src/data.js` · six products (named export)
- `src/templates.js` · `productCard` built with a template literal and destructured parameters
- `src/todo/` · the To-Do app refactored: `storage.js` (localStorage only), `tasks.js` (one-line immutable helpers), `todoApp.js` (state → render)
- `src/main.js` · imports everything and renders the product grid and the To-Do app

## Run it

```bash
npm install
npm run dev
```

## Self-check answers

1. **Array vs object destructuring:** arrays match by position (`const [a, b] = arr`); objects match by name (`const { name } = obj`).
2. **Rename with a default:** `const { title: heading = "Untitled" } = obj`
3. **`const [a, ...b] = [...x, ...y]`:** the `...b` on the left is **rest** (collects); `...x` and `...y` on the right are **spread** (expand).
4. **Update one item:** `tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))`
5. **`{ ...user }` is not enough:** it is a shallow copy, so `user.address` is still the same object. Copy that level too: `{ ...user, address: { ...user.address, city: "Huye" } }`.
6. **Named vs default export:** a file can have many named exports, imported with `{ }` and the exact name; only one default export, imported without braces under any name.
7. **When template literal HTML is unsafe:** when a value comes from a user or an unknown API, because it could contain HTML or scripts. Use `textContent` for that (the To-Do app does).