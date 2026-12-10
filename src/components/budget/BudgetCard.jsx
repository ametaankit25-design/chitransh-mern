import { motion } from 'framer-motion'
import { Check, Pencil, AlertTriangle } from 'lucide-react'
import { useState } from 'react'
import { currency } from '../../utils/calculations'

export default function BudgetCard({ item, onSave, index = 0 }) {
  const [editing, setEditing] = useState(false)
  const [amount, setAmount] = useState(item.budget)
  const status = item.percentage >= 100 ? 'over' : item.percentage >= 80 ? 'near' : 'safe'
  const save = (event) => {
    event.preventDefault()
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) return
    onSave(item.category, value)
    setEditing(false)
  }
  return (
    <motion.article className="budget-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
      <div className="budget-card-head"><span className="budget-category-dot" /><strong>{item.category}</strong>
        {status !== 'safe' && <span className={`budget-status ${status}`}>{status === 'over' ? <AlertTriangle size={12} /> : null}{status === 'over' ? 'Over budget' : 'Getting close'}</span>}
        <button className="icon-button budget-edit" onClick={() => { setAmount(item.budget); setEditing(!editing) }} aria-label={`Edit ${item.category} budget`}><Pencil size={14} /></button>
      </div>
      <div className="budget-numbers"><strong>{currency(item.spent)}</strong><span>of {currency(item.budget)}</span></div>
      <div className="progress-track"><motion.div className={`progress-fill ${status}`} initial={{ width: 0 }} animate={{ width: `${Math.min(item.percentage, 100)}%` }} transition={{ duration: 0.75, delay: index * 0.04 }} /></div>
      <div className="budget-card-foot"><span>{item.percentage}% used</span><strong className={item.remaining < 0 ? 'negative-text' : ''}>{item.remaining < 0 ? `${currency(Math.abs(item.remaining))} over` : `${currency(item.remaining)} left`}</strong></div>
      {editing && <form className="budget-edit-form" onSubmit={save}><label>Monthly limit <input type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} autoFocus /></label><button className="mini-save" type="submit" aria-label="Save budget"><Check size={15} /></button></form>}
    </motion.article>
  )
}
