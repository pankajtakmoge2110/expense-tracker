import { ExpenseProvider } from "./context/ExpenseContext"
import Summary from "./components/Summary"
import ExpenseForm from "./components/ExpenseForm"
import ExpenseList from "./components/ExpenseList"
import Chart from "./components/Chart"

function App() {
  return (
    <ExpenseProvider>
      <div className="container">
        <h1>💸 Expense Tracker</h1>
        <Summary />
        <div className="main-grid">
          <ExpenseForm />
          <Chart />
        </div>
        <ExpenseList />
      </div>
    </ExpenseProvider>
  )
}

export default App