import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowRight, Plus, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import StatCard from '../components/dashboard/StatCard'
import TransactionTable from '../components/transactions/TransactionTable'
import TransactionForm from '../components/transactions/TransactionForm'
import { useFinance } from '../context/FinanceContext'
import { getCategorySpending, getCurrentMonthTotals, getMonthlyTotals, getTotals } from '../utils/calculations'

const colors = ['#2d8a64', '#b2d8bc', '#efad70', '#9c88c7', '#72a9a0', '#e58f8a']

export default function Dashboard() {
  const { transactions, saveTransaction } = useFinance()
  const [modal, setModal] = useState(false)
  const totals = getTotals(transactions)
  const month = getCurrentMonthTotals(transactions)
  const monthly = getMonthlyTotals(transactions)
  const categories = getCategorySpending(transactions, month.month).slice(0, 5)
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  const incomeShare = month.income ? Math.round((month.savings / month.income) * 100) : 0
  const previousMonthIncome = monthly[monthly.length - 2]?.income || 0
  const incomeDifference = month.income - previousMonthIncome
  const incomeChange = previousMonthIncome ? Math.round((incomeDifference / previousMonthIncome) * 100) : 0
  const incomeTrend = incomeDifference > 0 ? 'Income is up from last month' : incomeDifference < 0 ? 'Income is down from last month' : 'Income is steady from last month'
  const addType = (type) => { setModal({ type }) }

  return (
    <div className="page-stack">
      <section className="welcome-strip"><div><span className="welcome-kicker"><span className="sparkle">✦</span> YOUR FINANCIAL SNAPSHOT</span><h2>Money feels better <em>in balance.</em></h2><p>A good plan isn't about perfection. It's about making progress that feels like you.</p></div><div className="snapshot-mark"><span>✳</span><small>{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase()}</small></div></section>

      <section className="stats-grid">
        <StatCard title="Total balance" amount={totals.balance} change="Your net position" note="across all activity" tone="balance" index={0} />
        <StatCard title="Income this month" amount={month.income} change="↗  Income" note="this month" tone="income" index={1} />
        <StatCard title="Spent this month" amount={month.expenses} change="↘  Outflow" note="this month" tone="expenses" index={2} />
        <StatCard title="Saved this month" amount={month.savings} change={`${incomeShare}%`} note="of monthly income" tone="savings" index={3} />
      </section>

      <section className="dashboard-main-grid">
        <article className="panel trend-panel">
          <div className="panel-header"><div><span className="eyebrow">YOUR CASH FLOW</span><h2>Income & expenses</h2></div><span className="period-pill">Last 6 months <span>⌄</span></span></div>
          <div className="chart-legend"><span><i className="legend-dot income-dot" />Income</span><span><i className="legend-dot expense-dot" />Expenses</span></div>
          <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={monthly} margin={{ top: 10, right: 6, left: -18, bottom: 0 }}><defs><linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a9a70" stopOpacity={0.19} /><stop offset="95%" stopColor="#3a9a70" stopOpacity={0} /></linearGradient><linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e9a293" stopOpacity={0.14} /><stop offset="95%" stopColor="#e9a293" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#edf0ed" strokeDasharray="3 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#929a95', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#929a95', fontSize: 10 }} tickFormatter={(value) => `$${value / 1000}k`} /><Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, '']} contentStyle={{ border: '1px solid #e8ede8', borderRadius: 10, boxShadow: '0 8px 24px #26362a12', fontSize: 12 }} /><Area type="monotone" dataKey="income" stroke="#358b66" strokeWidth={2.5} fill="url(#incomeGradient)" activeDot={{ r: 4 }} /><Area type="monotone" dataKey="expenses" stroke="#df987f" strokeWidth={2.2} fill="url(#expenseGradient)" activeDot={{ r: 4 }} /></AreaChart></ResponsiveContainer></div>
          <div className="chart-footnote"><span><i className="legend-dot income-dot" /> {incomeTrend}</span><strong>{previousMonthIncome ? `${incomeDifference > 0 ? '+' : ''}${incomeChange}%` : '—'} <ArrowRight size={14} /></strong></div>
        </article>
        <article className="panel category-panel">
          <div className="panel-header"><div><span className="eyebrow">WHERE IT GOES</span><h2>Spending breakdown</h2></div></div>
          {categories.length ? <><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categories} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="88%" paddingAngle={4} stroke="none" cornerRadius={4}>{categories.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}</Pie><Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} contentStyle={{ borderRadius: 10, border: '1px solid #e8ede8', fontSize: 12 }} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{categories.reduce((sum, item) => sum + item.value, 0) ? `$${(categories.reduce((sum, item) => sum + item.value, 0) / 1000).toFixed(1)}k` : '$0'}</strong><span>this month</span></div></div><div className="category-legend">{categories.slice(0, 4).map((item, index) => <div key={item.name}><span><i style={{ background: colors[index % colors.length] }} />{item.name}</span><strong>${item.value.toLocaleString()}</strong></div>)}</div></> : <div className="empty-chart">Your spending story will appear here.</div>}
          <Link className="panel-link" to="/reports">View full report <ArrowRight size={14} /></Link>
        </article>
      </section>

      <section className="bottom-grid">
        <article className="panel recent-panel"><div className="panel-header"><div><span className="eyebrow">THE LATEST</span><h2>Recent transactions</h2></div><Link className="panel-link header-link" to="/transactions">See all <ArrowRight size={14} /></Link></div><TransactionTable transactions={recent} compact /></article>
        <article className="quick-panel">
          <div className="quick-panel-top"><div><span className="eyebrow">MAKE IT COUNT</span><h2>What would you like to do?</h2></div><div className="quick-star">✳</div></div>
          <p>Keep your money picture up to date with a quick entry.</p>
          <button className="quick-action expense-quick" onClick={() => addType('expense')}><span className="quick-action-icon">−</span><span><strong>Add an expense</strong><small>Log something you spent</small></span><ArrowRight size={16} /></button>
          <button className="quick-action income-quick" onClick={() => addType('income')}><span className="quick-action-icon">＋</span><span><strong>Add income</strong><small>Record money coming in</small></span><ArrowRight size={16} /></button>
          <Link to="/insights" className="assistant-note"><span><Sparkles size={16} /></span><span>Curious what your spending says?<strong>Meet your money assistant</strong></span><ArrowRight size={15} /></Link>
        </article>
      </section>
      <AnimatePresence>{modal && <TransactionForm initial={modal.type ? { type: modal.type } : undefined} onSave={(item) => { saveTransaction(item); setModal(false) }} onClose={() => setModal(false)} />}</AnimatePresence>
    </div>
  )
}
