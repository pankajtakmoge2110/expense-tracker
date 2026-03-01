import { useState } from "react"
import { useExpense } from "../context/ExpenseContext"

const categories = ["Food", "Transport", "Shopping", "Entertainment", "Health", "Other"]

function ExpenseForm() {
  const { addExpense } = useExpense()

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0]
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title || !form.amount) return alert("Please fill all fields")
    addExpense(form)
    setForm({ title: "", amount: "", category: "Food", date: new Date().toISOString().split("T")[0] })
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h3>Add Expense</h3>
      <div className="form-grid">
        <input
          type="text"
          name="title"
          placeholder="Expense title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount (₹)"
          value={form.amount}
          onChange={handleChange}
        />
        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
      </div>
      <button type="submit">+ Add Expense</button>
    </form>
  )
}

export default ExpenseForm