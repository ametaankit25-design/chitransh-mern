import { getBudgetUsage, getCategorySpending, getGoalProgress, getMonthlyTotals } from './calculations'

export function generateInsights(transactions, budgets, goals) {
  const categories = getCategorySpending(transactions)
  const frequency = transactions
    .filter((item) => item.type === 'expense')
    .reduce((result, item) => {
      result[item.category] = result[item.category] || { count: 0, total: 0 }
      result[item.category].count += 1
      result[item.category].total += Number(item.amount)
      return result
    }, {})
  const commonCategories = Object.entries(frequency)
    .map(([name, value]) => ({ name, count: value.count, value: value.total }))
    .sort((a, b) => b.count - a.count)
  const monthly = getMonthlyTotals(transactions, 6)
  const currentMonth = monthly[monthly.length - 1]
  const previousMonth = monthly[monthly.length - 2]
  const change = previousMonth?.expenses ? Math.round(((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses) * 100) : 0
  const usage = getBudgetUsage(transactions, budgets)
  const overBudget = usage.filter((item) => item.percentage >= 100)
  const approaching = usage.filter((item) => item.percentage >= 80 && item.percentage < 100)
  const recentMonths = monthly.slice(-3)
  const recentExpenses = transactions.filter((item) => item.type === 'expense' && recentMonths.some((month) => month.key === item.date.slice(0, 7)))
  const recentByCategory = recentExpenses.reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + Number(item.amount)
    return result
  }, {})
  const recommendations = Object.entries(recentByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, total]) => {
    const item = { name, value: total }
    const currentBudget = Number(budgets[item.name]) || 0
    const average = Math.round(item.value / Math.max(recentMonths.length, 1))
    const nextBudget = Math.ceil((average * 1.1) / 10) * 10
    return {
      category: item.name,
      currentBudget,
      suggestedBudget: currentBudget >= nextBudget ? currentBudget : nextBudget,
      average,
      explanation: currentBudget && average > currentBudget
        ? `Your recent monthly average is above the limit. A little more room could make this plan more realistic.`
        : currentBudget >= nextBudget
          ? `Your recent monthly average is ${Math.round((average / currentBudget) * 100)}% of the limit. Your current plan looks well matched.`
          : `A modest buffer above your recent monthly average can help absorb the occasional surprise.`,
    }
  })

  return {
    categories,
    commonCategories,
    monthly,
    spendingChange: { amount: currentMonth?.expenses || 0, previous: previousMonth?.expenses || 0, change },
    budgetAlerts: { overBudget, approaching },
    goals: goals.map(getGoalProgress),
    recommendations,
  }
}
