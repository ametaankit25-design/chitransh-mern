const monthDate = (offset, day) => {
  const date = new Date()
  date.setDate(1)
  date.setMonth(date.getMonth() + offset)
  date.setDate(offset === 0 ? Math.min(day, new Date().getDate()) : day)
  return date.toISOString().slice(0, 10)
}

const records = [
  [-5, 'Salary · Northstar Studio', 4850, 'income', 'Salary', 'Monthly salary'],
  [-5, 'Apartment rent', 1420, 'expense', 'Housing', 'Monthly rent'],
  [-5, 'Whole Foods Market', 126, 'expense', 'Groceries', 'Weekly groceries'],
  [-5, 'Metro card', 58, 'expense', 'Transport', 'Transit pass'],
  [-4, 'Salary · Northstar Studio', 4850, 'income', 'Salary', 'Monthly salary'],
  [-4, 'Rent & utilities', 1585, 'expense', 'Housing', 'Rent and electricity'],
  [-4, 'Dinner at Lilia', 94, 'expense', 'Dining', 'Dinner with friends'],
  [-4, 'Freelance · Fieldwork', 620, 'income', 'Freelance', 'Brand project'],
  [-3, 'Salary · Northstar Studio', 4850, 'income', 'Salary', 'Monthly salary'],
  [-3, 'Rent & utilities', 1510, 'expense', 'Housing', 'Monthly housing'],
  [-3, 'Market & pantry', 214, 'expense', 'Groceries', 'Monthly groceries'],
  [-3, 'Pilates membership', 89, 'expense', 'Health', 'Studio membership'],
  [-2, 'Salary · Northstar Studio', 4850, 'income', 'Salary', 'Monthly salary'],
  [-2, 'Rent & utilities', 1510, 'expense', 'Housing', 'Monthly housing'],
  [-2, 'Weekend in Hudson', 286, 'expense', 'Travel', 'Train and stay'],
  [-2, 'Freelance · Fieldwork', 850, 'income', 'Freelance', 'Editorial project'],
  [-1, 'Salary · Northstar Studio', 4850, 'income', 'Salary', 'Monthly salary'],
  [-1, 'Rent & utilities', 1510, 'expense', 'Housing', 'Monthly housing'],
  [-1, 'Groceries & market', 248, 'expense', 'Groceries', 'Weekly groceries'],
  [-1, 'Coffee & lunch', 132, 'expense', 'Dining', 'Meals out'],
  [0, 'Salary · Northstar Studio', 4850, 'income', 'Salary', 'Monthly salary'],
  [0, 'Rent & utilities', 1510, 'expense', 'Housing', 'Monthly housing'],
  [0, 'Grocery run', 184, 'expense', 'Groceries', 'Weekly groceries'],
  [0, 'Streaming subscription', 18, 'expense', 'Entertainment', 'Monthly subscription'],
]

export const mockTransactions = records.map(([offset, title, amount, type, category, description], index) => ({
  id: `seed-${index + 1}`,
  title,
  amount,
  type,
  category,
  description,
  date: monthDate(offset, [3, 5, 8, 12, 14, 17, 19, 21, 23, 26, 27][index % 11]),
}))

export const expenseCategories = [
  'Housing',
  'Groceries',
  'Dining',
  'Transport',
  'Health',
  'Entertainment',
  'Shopping',
  'Travel',
  'Education',
  'Other',
]

export const incomeCategories = ['Salary', 'Freelance', 'Investments', 'Gift', 'Other']
