export const currency = (value, compact = false) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
    ...(compact ? { notation: 'compact', compactDisplay: 'short' } : {}),
  }).format(Number(value) || 0)

export const monthKey = (date) => {
  const value = date instanceof Date ? date : new Date(`${date}T12:00:00`)
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}`
}

export const monthLabel = (key, options = { month: 'short' }) =>
  new Date(`${key}-01T12:00:00`).toLocaleDateString('en-US', options)

export const getTotals = (transactions) => {
  const income = transactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0)
  const expenses = transactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0)
  return { income, expenses, balance: income - expenses, savings: income - expenses }
}

export const getMonthlyTotals = (transactions, count = 6, endDate = new Date()) => {
  const months = []
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    const date = new Date(endDate.getFullYear(), endDate.getMonth() - offset, 1)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const rows = transactions.filter((item) => monthKey(item.date) === key)
    months.push({
      key,
      month: monthLabel(key),
      income: rows.filter((item) => item.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0),
      expenses: rows.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0),
    })
  }
  return months
}

export const getCategorySpending = (transactions, month) => {
  const rows = transactions.filter((item) => item.type === 'expense' && (!month || monthKey(item.date) === month))
  const total = rows.reduce((sum, item) => sum + Number(item.amount), 0)
  const grouped = rows.reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + Number(item.amount)
    return result
  }, {})
  return Object.entries(grouped)
    .map(([name, value]) => ({ name, value, percentage: total ? Math.round((value / total) * 100) : 0 }))
    .sort((a, b) => b.value - a.value)
}

export const getBudgetUsage = (transactions, budgets, month = monthKey(new Date())) =>
  Object.entries(budgets).map(([category, budget]) => {
    const spent = transactions
      .filter((item) => item.type === 'expense' && item.category === category && monthKey(item.date) === month)
      .reduce((sum, item) => sum + Number(item.amount), 0)
    return { category, budget: Number(budget), spent, remaining: Number(budget) - spent, percentage: Number(budget) ? Math.round((spent / Number(budget)) * 100) : 0 }
  })

export const getGoalProgress = (goal) => ({
  ...goal,
  percentage: goal.target ? Math.min(100, Math.round((goal.saved / goal.target) * 100)) : 0,
  remaining: Math.max(0, goal.target - goal.saved),
})

export const getCurrentMonthTotals = (transactions) => {
  const key = monthKey(new Date())
  const rows = transactions.filter((item) => monthKey(item.date) === key)
  return { ...getTotals(rows), month: key }
}

export const formatDate = (date) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
