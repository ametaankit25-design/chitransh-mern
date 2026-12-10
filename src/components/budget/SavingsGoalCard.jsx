import { motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Check, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { currency } from '../../utils/calculations'

export default function SavingsGoalCard({ goal, onContribute, onDelete, index = 0 }) {
  const [adding, setAdding] = useState(false)
  const [amount, setAmount] = useState('')
  const complete = goal.percentage >= 100
  const submit = (event) => {
    event.preventDefault()
    const contribution = Number(amount)
    if (!Number.isFinite(contribution) || contribution <= 0) return
    onContribute({ ...goal, saved: goal.saved + contribution })
    setAmount('')
    setAdding(false)
  }
  return (
    <motion.article className={`goal-card ${complete ? 'goal-complete' : ''}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
      <div className="goal-card-top"><div className={`goal-symbol ${complete ? 'complete' : ''}`}>{complete ? <Check size={18} /> : <span>✦</span>}</div><div className="goal-actions">{complete && <span className="complete-label">REACHED</span>}<button className="icon-button goal-delete" onClick={() => onDelete(goal.id)} aria-label={`Delete ${goal.title}`}><Trash2 size={15} /></button></div></div>
      <h3>{goal.title}</h3>
      <div className="goal-total"><strong>{currency(goal.saved)}</strong><span>of {currency(goal.target)}</span></div>
      <div className="progress-track goal-progress"><motion.div className="progress-fill goal-fill" initial={{ width: 0 }} animate={{ width: `${goal.percentage}%` }} transition={{ duration: 0.8, delay: index * 0.06 }} /></div>
      <div className="goal-meta"><span>{goal.percentage}% there</span><span>{complete ? 'Beautifully done' : `${currency(goal.remaining)} to go`}</span></div>
      <div className="goal-bottom"><span><CalendarDays size={14} /> By {new Date(`${goal.targetDate}T12:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span><button className="contribute-button" disabled={complete} onClick={() => setAdding(!adding)}>{complete ? 'Goal reached' : <><Plus size={14} /> Add money</>}</button></div>
      {adding && <form className="contribution-form" onSubmit={submit}><label>Add a contribution<input autoFocus type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Amount" required /></label><button type="submit" className="mini-save" aria-label="Save contribution"><ArrowUpRight size={15} /></button></form>}
    </motion.article>
  )
}
