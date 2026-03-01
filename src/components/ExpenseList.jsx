import { useState } from "react"
import { useExpense } from "../context/ExpenseContext"
import ExpenseItem from "./ExpenseItem"

const categories = ["All", "Food", "Transport", "Shopping", "Entertainment", "Health", "Other"]

function ExpenseList() {
  const { expenses } = useExpense()
  const [filter, setFilter] = useState("All")

  const filtered = filter === "All"
    ? expenses
    : expenses.filter((e) => e.category === filter)

  return (
    <div className="expense-list">
      <div className="list-header">
        <h3>Transactions</h3>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-msg">No expenses found 🎉</p>
      ) : (
        filtered.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} />
        ))
      )}
    </div>
  )
}

export default ExpenseList