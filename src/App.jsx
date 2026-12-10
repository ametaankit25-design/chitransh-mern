import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import BudgetGoals from './pages/BudgetGoals'
import Reports from './pages/Reports'
import AIInsights from './pages/AIInsights'
import { FinanceProvider } from './context/FinanceContext'
import './styles.css'

export default function App() {
  return (
    <FinanceProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/budgets" element={<BudgetGoals />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/insights" element={<AIInsights />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FinanceProvider>
  )
}
