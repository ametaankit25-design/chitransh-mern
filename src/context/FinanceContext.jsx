import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { mockTransactions } from '../data/mockTransactions'
import { mockBudgets } from '../data/mockBudgets'
import { mockGoals } from '../data/mockGoals'

const FinanceContext = createContext(null)

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useLocalStorage('verdant-transactions-v1', mockTransactions)
  const [budgets, setBudgets] = useLocalStorage('verdant-budgets-v1', mockBudgets)
  const [goals, setGoals] = useLocalStorage('verdant-goals-v1', mockGoals)

  const saveTransaction = (transaction) => {
    setTransactions((current) => {
      const exists = current.some((item) => item.id === transaction.id)
      return exists ? current.map((item) => item.id === transaction.id ? transaction : item) : [transaction, ...current]
    })
  }

  const deleteTransaction = (id) => setTransactions((current) => current.filter((item) => item.id !== id))
  const saveBudget = (category, amount) => setBudgets((current) => ({ ...current, [category]: Number(amount) }))
  const saveGoal = (goal) => setGoals((current) => goal.id
    ? current.map((item) => item.id === goal.id ? goal : item)
    : [{ ...goal, id: `goal-${Date.now()}` }, ...current])
  const deleteGoal = (id) => setGoals((current) => current.filter((item) => item.id !== id))

  return (
    <FinanceContext.Provider value={{ transactions, budgets, goals, saveTransaction, deleteTransaction, saveBudget, saveGoal, deleteGoal }}>
      {children}
    </FinanceContext.Provider>
  )
}

export const useFinance = () => {
  const context = useContext(FinanceContext)
  if (!context) throw new Error('useFinance must be used within FinanceProvider')
  return context
}
