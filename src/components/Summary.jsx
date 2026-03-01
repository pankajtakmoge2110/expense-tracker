import { useExpense } from "../context/ExpenseContext"

function Summary() {
  const { expenses } = useExpense()

  const totalExpense = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0)

  return (
    <div className="summary">
      <div className="summary-card total">
        <h4>Total Spent</h4>
        <p>₹{totalExpense.toFixed(2)}</p>
      </div>
      <div className="summary-card count">
        <h4>Transactions</h4>
        <p>{expenses.length}</p>
      </div>
    </div>
  )
}

export default Summary