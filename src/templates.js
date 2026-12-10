// Template literals + destructured parameters.
// Our own product data, so building HTML strings is safe here.
export function productCard({ name, emoji, price, category, inStock = true }) {
  return `
    <article class="flex flex-col rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div class="flex aspect-square items-center justify-center rounded-lg bg-slate-50 text-6xl" aria-hidden="true">${emoji}</div>
      <p class="mt-3 text-xs uppercase tracking-wide text-slate-500">${category}</p>
      <h3 class="font-semibold">${name}</h3>
      <p class="text-slate-600">${price.toLocaleString("en-US")} RWF</p>
      ${
        inStock
          ? `<button type="button" class="mt-3 rounded-lg bg-emerald-600 py-2 text-sm text-white">Add to cart</button>`
          : `<p class="mt-3 text-sm font-medium text-red-600">Out of stock</p>`
      }
    </article>
  `
}