import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Plus, ShieldCheck, Target, WalletCards, X } from 'lucide-react'
import BudgetCard from '../components/budget/BudgetCard'
import SavingsGoalCard from '../components/budget/SavingsGoalCard'
import { useFinance } from '../context/FinanceContext'
import { expenseCategories } from '../data/mockTransactions'
import { getBudgetUsage, getCurrentMonthTotals, getGoalProgress, currency } from '../utils/calculations'

function GoalForm({ onClose, onSave }) {
  const [form, setForm] = useState({ title: '', target: '', saved: '0', targetDate: '' })
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const submit = (event) => {
    event.preventDefault()
    const target = Number(form.target)
    const saved = Number(form.saved)
    if (!form.title.trim() || target <= 0 || saved < 0 || !form.targetDate) return
    onSave({ title: form.title.trim(), target, saved, targetDate: form.targetDate })
    onClose()
  }
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><motion.section className="modal-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} role="dialog" aria-modal="true"><div className="modal-heading"><div><span className="eyebrow">SOMETHING TO LOOK FORWARD TO</span><h2>Create a savings goal</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div><form onSubmit={submit}><label className="field-label">Give your goal a name<input autoFocus maxLength={70} value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="e.g. A weekend away" required /></label><div className="form-grid"><label className="field-label">Target amount<input type="number" min="1" step="0.01" value={form.target} onChange={(event) => update('target', event.target.value)} placeholder="5000" required /></label><label className="field-label">Already saved<input type="number" min="0" step="0.01" value={form.saved} onChange={(event) => update('saved', event.target.value)} /></label></div><label className="field-label">Target date<input type="date" min={new Date().toISOString().slice(0, 10)} value={form.targetDate} onChange={(event) => update('targetDate', event.target.value)} required /></label><div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary">Create goal <ArrowRight size={15} /></button></div></form></motion.section></div>
}

export default function BudgetGoals() {
  const { transactions, budgets, goals, saveBudget, saveGoal, deleteGoal } = useFinance()
  const [goalModal, setGoalModal] = useState(false)
  const usage = useMemo(() => getBudgetUsage(transactions, budgets), [transactions, budgets])
  const totalBudget = Object.values(budgets).reduce((sum, amount) => sum + Number(amount), 0)
  const totalSpent = usage.reduce((sum, item) => sum + item.spent, 0)
  const totalLeft = totalBudget - totalSpent
  const month = getCurrentMonthTotals(transactions)
  const progressGoals = goals.map(getGoalProgress)
  const goalSaved = goals.reduce((sum, goal) => sum + Number(goal.saved), 0)
  const goalTargets = goals.reduce((sum, goal) => sum + Number(goal.target), 0)

  return (
    <div className="page-stack">
      <section className="page-intro-row"><div><span className="eyebrow">INTENTION, MEET ACTION</span><h2>Give your money a direction.</h2><p>Good budgets make space for the things you care about.</p></div><div className="intro-flower">✳</div></section>
      <section className="budget-summary-grid">
        <article className="budget-summary-card budget-total"><div className="summary-icon"><WalletCards size={18} /></div><span>MONTHLY PLAN</span><strong>{currency(totalBudget)}</strong><small>Across {Object.keys(budgets).length} spending categories</small><div className="summary-line"><span>of monthly income</span><span>{month.income ? Math.round(totalBudget / month.income * 100) : 0}% planned</span></div></article>
        <article className="budget-summary-card"><div className="summary-icon spent-icon"><ArrowRight size={18} /></div><span>SPENT SO FAR</span><strong>{currency(totalSpent)}</strong><small>Of your category budgets this month</small><div className="summary-track"><div style={{ width: `${Math.min(totalBudget ? totalSpent / totalBudget * 100 : 0, 100)}%` }} /></div></article>
        <article className={`budget-summary-card ${totalLeft < 0 ? 'summary-warning' : ''}`}><div className="summary-icon left-icon"><ShieldCheck size={18} /></div><span>ROOM TO BREATHE</span><strong>{currency(totalLeft)}</strong><small>{totalLeft < 0 ? 'Your combined budgets have been exceeded.' : 'Still available in your monthly plan.'}</small><div className="summary-line"><span>Current month</span><span>{totalBudget ? Math.round(totalSpent / totalBudget * 100) : 0}% used</span></div></article>
      </section>
      <section className="panel budget-planner">
        <div className="section-title-row"><div><span className="eyebrow">A GENTLE GUARDRAIL</span><h2>Monthly budget planner</h2><p>Set a limit that feels right. Adjust it whenever life does.</p></div><span className="panel-count">{usage.filter((item) => item.percentage >= 80).length} categories need a look</span></div>
        <div className="budget-cards-grid">{expenseCategories.map((category, index) => {
          const item = usage.find((row) => row.category === category) || { category, budget: budgets[category] || 0, spent: 0, remaining: budgets[category] || 0, percentage: 0 }
          return <BudgetCard key={category} item={item} onSave={saveBudget} index={index} />
        })}</div>
      </section>
      <section className="goals-section">
        <div className="section-title-row"><div><span className="eyebrow">FUTURE YOU SAYS THANKS</span><h2>Savings goals</h2><p>Every contribution is a promise you keep to yourself.</p></div><button className="button button-outline" onClick={() => setGoalModal(true)}><Plus size={16} /> New goal</button></div>
        <div className="goals-overview"><div className="goal-overview-icon"><Target size={19} /></div><div><span>You're working toward</span><strong>{currency(goalTargets)}<small> across {goals.length} goals</small></strong></div><div className="goals-overview-progress"><div className="progress-track"><motion.div className="progress-fill goal-fill" initial={{ width: 0 }} animate={{ width: `${goalTargets ? Math.min(goalSaved / goalTargets * 100, 100) : 0}%` }} /></div><span>{goalTargets ? Math.round(goalSaved / goalTargets * 100) : 0}% of the way there · {currency(goalSaved)} saved</span></div><span className="goals-spark">✳</span></div>
        {progressGoals.length ? <div className="goals-grid">{progressGoals.map((goal, index) => <SavingsGoalCard key={goal.id} goal={goal} onContribute={saveGoal} onDelete={deleteGoal} index={index} />)}</div> : <div className="empty-state panel"><div className="empty-icon"><Target size={21} /></div><strong>Nothing on the horizon just yet</strong><p>Create your first goal and start making it happen.</p></div>}
      </section>
      <AnimatePresence>{goalModal && <GoalForm onSave={saveGoal} onClose={() => setGoalModal(false)} />}</AnimatePresence>
    </div>
  )
}
