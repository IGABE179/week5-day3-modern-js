import "./style.css"
import { products } from "./data.js"
import { productCard } from "./templates.js"
import { startTodoApp } from "./todo/todoApp.js"

// Product grid: map each product through the template, then join into one string
document.querySelector("#products").innerHTML = products.map(productCard).join("")

startTodoApp({
  form: document.querySelector("#todo-form"),
  input: document.querySelector("#todo-input"),
  list: document.querySelector("#todo-list"),
  counter: document.querySelector("#todo-counter"),
})