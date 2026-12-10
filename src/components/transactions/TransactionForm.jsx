import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { expenseCategories, incomeCategories } from '../../data/mockTransactions'

export default function TransactionForm({ initial, onSave, onClose }) {
  const isEditing = Boolean(initial?.id)
  const [type, setType] = useState(initial?.type || 'expense')
  const [form, setForm] = useState({
    title: initial?.title || '',
    amount: initial?.amount ?? '',
    category: initial?.category || (initial?.type === 'income' ? incomeCategories[0] : expenseCategories[0]),
    date: initial?.date || new Date().toISOString().slice(0, 10),
    description: initial?.description || '',
  })
  const categories = type === 'income' ? incomeCategories : expenseCategories
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const amount = Number(form.amount)
    if (!form.title.trim() || !Number.isFinite(amount) || amount <= 0 || !form.date) return
    onSave({ ...initial, ...form, title: form.title.trim(), amount, type, id: initial?.id || `transaction-${Date.now()}` })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <motion.section className="modal-card" initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} role="dialog" aria-modal="true" aria-labelledby="transaction-modal-title">
        <div className="modal-heading"><div><span className="eyebrow">{isEditing ? 'MAKE A CHANGE' : 'ADD TO YOUR STORY'}</span><h2 id="transaction-modal-title">{isEditing ? 'Edit transaction' : 'Add a transaction'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div>
        <form onSubmit={handleSubmit}>
          <div className="type-toggle"><button type="button" className={type === 'expense' ? 'selected expense-select' : ''} onClick={() => { setType('expense'); setField('category', expenseCategories[0]) }}>Expense</button><button type="button" className={type === 'income' ? 'selected income-select' : ''} onClick={() => { setType('income'); setField('category', incomeCategories[0]) }}>Income</button></div>
          <label className="field-label">What was it for?<input autoFocus value={form.title} onChange={(event) => setField('title', event.target.value)} placeholder="e.g. Morning coffee" required maxLength={70} /></label>
          <div className="form-grid">
            <label className="field-label">Amount<input type="number" min="0.01" step="0.01" value={form.amount} onChange={(event) => setField('amount', event.target.value)} placeholder="0.00" required /></label>
            <label className="field-label">Date<input type="date" value={form.date} onChange={(event) => setField('date', event.target.value)} required /></label>
          </div>
          <label className="field-label">Category<select value={form.category} onChange={(event) => setField('category', event.target.value)}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label className="field-label">A note <span className="optional">OPTIONAL</span><textarea rows="2" maxLength={180} value={form.description} onChange={(event) => setField('description', event.target.value)} placeholder="Add a little context..." /></label>
          <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary">{isEditing ? 'Save changes' : 'Add transaction'}</button></div>
        </form>
      </motion.section>
    </div>
  )
}
