import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, Plus, SlidersHorizontal } from 'lucide-react'
import TransactionForm from '../components/transactions/TransactionForm'
import TransactionFilters from '../components/transactions/TransactionFilters'
import TransactionTable from '../components/transactions/TransactionTable'
import { useFinance } from '../context/FinanceContext'
import { currency, getTotals } from '../utils/calculations'

const blankFilters = { search: '', type: '', category: '', from: '', to: '' }

export default function Transactions() {
  const { transactions, saveTransaction, deleteTransaction } = useFinance()
  const [filters, setFilters] = useState(blankFilters)
  const [sort, setSort] = useState('date-desc')
  const [modal, setModal] = useState(null)
  const sortedTransactions = useMemo(() => {
    const filtered = transactions.filter((item) => {
      const query = filters.search.trim().toLowerCase()
      return (!query || `${item.title} ${item.description || ''}`.toLowerCase().includes(query))
        && (!filters.type || item.type === filters.type)
        && (!filters.category || item.category === filters.category)
        && (!filters.from || item.date >= filters.from)
        && (!filters.to || item.date <= filters.to)
    })
    return filtered.sort((a, b) => sort === 'amount-desc' ? b.amount - a.amount : sort === 'amount-asc' ? a.amount - b.amount : sort === 'date-asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))
  }, [transactions, filters, sort])
  const totals = getTotals(transactions)
  const setFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }))
  const remove = (id) => {
    const item = transactions.find((transaction) => transaction.id === id)
    if (item && window.confirm(`Delete “${item.title}”? This can't be undone.`)) deleteTransaction(id)
  }

  return (
    <div className="page-stack">
      <section className="page-intro-row"><div><span className="eyebrow">YOUR MONEY, MOVING</span><h2>Every little detail.</h2><p>All the ins and outs, in one thoughtful place.</p></div><button className="button button-primary" onClick={() => setModal({})}><Plus size={16} /> Add transaction</button></section>
      <section className="transaction-overview">
        <div className="overview-copy"><span>ALL-TIME ACTIVITY</span><strong>{transactions.length} <small>transactions</small></strong><p>A complete record of your financial journey.</p></div>
        <div className="overview-stat"><div className="overview-icon in"><ArrowDownLeft size={17} /></div><span>Total income</span><strong>{currency(totals.income)}</strong></div>
        <div className="overview-stat"><div className="overview-icon out"><ArrowUpRight size={17} /></div><span>Total expenses</span><strong>{currency(totals.expenses)}</strong></div>
        <div className="overview-decoration">↗</div>
      </section>
      <section className="panel transactions-panel">
        <div className="panel-header"><div><span className="eyebrow">ACTIVITY</span><h2>Transaction history</h2></div><label className="sort-control"><SlidersHorizontal size={14} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort transactions"><option value="date-desc">Newest first</option><option value="date-asc">Oldest first</option><option value="amount-desc">Amount: high to low</option><option value="amount-asc">Amount: low to high</option></select></label></div>
        <TransactionFilters filters={filters} onChange={setFilter} onClear={() => setFilters(blankFilters)} resultCount={sortedTransactions.length} />
        <TransactionTable transactions={sortedTransactions} onEdit={setModal} onDelete={remove} />
      </section>
      <AnimatePresence>{modal && <TransactionForm initial={modal.id ? modal : undefined} onSave={(item) => { saveTransaction(item); setModal(null) }} onClose={() => setModal(null)} />}</AnimatePresence>
    </div>
  )
}
