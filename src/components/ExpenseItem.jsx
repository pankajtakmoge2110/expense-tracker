import { useExpense } from "../context/ExpenseContext"

const categoryColors = {
  Food: "#f6ad55",
  Transport: "#68d391",
  Shopping: "#76e4f7",
  Entertainment: "#b794f4",
  Health: "#fc8181",
  Other: "#a0aec0"
}

function ExpenseItem({ expense }) {
  const { deleteExpense } = useExpense()

  return (
    <div className="expense-item">
      <div className="expense-left">
        <span
          className="category-badge"
          style={{ background: categoryColors[expense.category] }}
        >
          {expense.category}
        </span>
        <div>
          <p className="expense-title">{expense.title}</p>
          <p className="expense-date">{expense.date}</p>
        </div>
      </div>
      <div className="expense-right">
        <p className="expense-amount">₹{Number(expense.amount).toFixed(2)}</p>
        <button className="delete-btn" onClick={() => deleteExpense(expense.id)}>✕</button>
      </div>
    </div>
  )
}

export default ExpenseItem