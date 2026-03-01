import { useExpense } from "../context/ExpenseContext"
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts"

const COLORS = {
  Food: "#f6ad55",
  Transport: "#68d391",
  Shopping: "#76e4f7",
  Entertainment: "#b794f4",
  Health: "#fc8181",
  Other: "#a0aec0"
}

function Chart() {
  const { expenses } = useExpense()

  // Group expenses by category and sum amounts
  const data = Object.entries(
    expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount)
      return acc
    }, {})
  ).map(([name, value]) => ({ name, value }))

  if (data.length === 0) {
    return (
      <div className="chart-box">
        <h3>Spending Breakdown</h3>
        <p className="empty-msg">Add expenses to see chart 📊</p>
      </div>
    )
  }

  return (
    <div className="chart-box">
      <h3>Spending Breakdown</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name] || "#a0aec0"} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default Chart