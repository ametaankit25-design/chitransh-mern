import { useMemo, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, Download, FileSpreadsheet, Wallet } from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useFinance } from '../context/FinanceContext'
import { currency, getCategorySpending, getMonthlyTotals, monthKey } from '../utils/calculations'
import { exportCSV } from '../utils/exportCSV'

const palette = ['#348c65', '#a8cfb2', '#e5a377', '#a18ec5', '#74aaa1', '#d98d83', '#dcbd73']

export default function Reports() {
  const { transactions } = useFinance()
  const [period, setPeriod] = useState('6')
  const [selectedYear, setSelectedYear] = useState(String(new Date().getFullYear()))
  const years = [...new Set([new Date().getFullYear(), ...transactions.map((item) => Number(item.date.slice(0, 4)))])].sort((a, b) => b - a)
  const yearlyRows = useMemo(() => getMonthlyTotals(transactions, 12, new Date(Number(selectedYear), 11, 1)).filter((item) => item.key.startsWith(selectedYear)), [transactions, selectedYear])
  const visibleRows = period === 'year' ? yearlyRows : yearlyRows.slice(-Number(period))
  const categories = getCategorySpending(transactions, monthKey(new Date())).slice(0, 6)
  const selectedTotals = visibleRows.reduce((result, item) => ({ income: result.income + item.income, expenses: result.expenses + item.expenses, savings: result.savings + item.income - item.expenses }), { income: 0, expenses: 0, savings: 0 })
  const highest = [...categories].sort((a, b) => b.value - a.value)[0]
  const exportReport = () => {
    const rows = [
      ['Verdant financial summary', selectedYear],
      ['Period', period === 'year' ? 'Full year' : `Last ${period} months`],
      ['Income', selectedTotals.income],
      ['Expenses', selectedTotals.expenses],
      ['Net savings', selectedTotals.savings],
      [],
      ['Month', 'Income', 'Expenses', 'Net savings'],
      ...visibleRows.map((item) => [item.month, item.income, item.expenses, item.income - item.expenses]),
      [],
      ['Current month category', 'Amount', 'Share of expenses'],
      ...categories.map((item) => [item.name, item.value, `${item.percentage}%`]),
      [],
      ['Transaction date', 'Title', 'Type', 'Category', 'Amount', 'Description'],
      ...transactions.filter((item) => item.date.startsWith(selectedYear)).map((item) => [item.date, item.title, item.type, item.category, item.amount, item.description || '']),
    ]
    exportCSV(`verdant-financial-summary-${selectedYear}.csv`, rows)
  }

  return (
    <div className="page-stack">
      <section className="page-intro-row report-intro"><div><span className="eyebrow">A MOMENT TO REFLECT</span><h2>Patterns worth noticing.</h2><p>See how your money moves, month after month.</p></div><button className="button button-outline" onClick={exportReport}><Download size={16} /> Export summary</button></section>
      <section className="report-filter-bar"><div><span className="report-filter-icon"><FileSpreadsheet size={16} /></span><div><strong>Financial overview</strong><small>Explore your financial activity over time.</small></div></div><div className="report-selects"><label>YEAR <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)}>{years.map((year) => <option key={year}>{year}</option>)}</select></label><label>PERIOD <select value={period} onChange={(event) => setPeriod(event.target.value)}><option value="3">Last 3 months</option><option value="6">Last 6 months</option><option value="12">Last 12 months</option><option value="year">Full selected year</option></select></label></div></section>
      <section className="report-metrics">
        <article className="report-metric"><div className="metric-label"><span className="metric-icon income"><ArrowDownLeft size={16} /></span>INCOME</div><strong>{currency(selectedTotals.income)}</strong><small>Across selected period</small></article>
        <article className="report-metric"><div className="metric-label"><span className="metric-icon expense"><ArrowUpRight size={16} /></span>EXPENSES</div><strong>{currency(selectedTotals.expenses)}</strong><small>Across selected period</small></article>
        <article className="report-metric"><div className="metric-label"><span className="metric-icon savings"><Wallet size={16} /></span>NET SAVINGS</div><strong className={selectedTotals.savings < 0 ? 'negative-text' : ''}>{currency(selectedTotals.savings)}</strong><small>Income less expenses</small></article>
        <article className="report-metric highlight-metric"><div className="metric-label"><span className="metric-icon peak">✳</span>TOP SPEND THIS MONTH</div><strong>{highest?.name || '—'}</strong><small>{highest ? `${currency(highest.value)} · ${highest.percentage}% of spend` : 'No expenses recorded this month'}</small></article>
      </section>
      <section className="reports-chart-grid">
        <article className="panel report-main-chart"><div className="panel-header"><div><span className="eyebrow">CASH FLOW</span><h2>Income against spending</h2></div><span className="chart-period-label">{selectedYear}</span></div>
          {visibleRows.length ? <div className="report-line-chart"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={visibleRows} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}><CartesianGrid vertical={false} stroke="#edf0ed" strokeDasharray="3 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#929a95', fontSize: 11 }} dy={8} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#929a95', fontSize: 10 }} tickFormatter={(value) => `$${value / 1000}k`} /><Tooltip formatter={(value) => [currency(value), '']} contentStyle={{ borderRadius: 10, border: '1px solid #e8ede8', fontSize: 12 }} /><Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, paddingTop: 16 }} /><Bar dataKey="income" name="Income" fill="#76b18c" radius={[4, 4, 0, 0]} maxBarSize={24} /><Bar dataKey="expenses" name="Expenses" fill="#e8b39e" radius={[4, 4, 0, 0]} maxBarSize={24} /></ComposedChart></ResponsiveContainer></div> : <div className="empty-chart">No activity recorded for this reporting period.</div>}
        </article>
        <article className="panel report-category-panel"><div className="panel-header"><div><span className="eyebrow">THIS MONTH</span><h2>Where it went</h2></div></div>
          {categories.length ? <><div className="report-donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categories} dataKey="value" nameKey="name" innerRadius="67%" outerRadius="88%" paddingAngle={4} stroke="none" cornerRadius={4}>{categories.map((item, index) => <Cell key={item.name} fill={palette[index % palette.length]} />)}</Pie><Tooltip formatter={(value) => [currency(value), '']} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{currency(categories.reduce((sum, item) => sum + item.value, 0), true)}</strong><span>expenses</span></div></div><div className="report-category-list">{categories.slice(0, 5).map((item, index) => <div key={item.name}><span><i style={{ background: palette[index % palette.length] }} />{item.name}</span><strong>{currency(item.value)}</strong></div>)}</div></> : <div className="empty-chart">Add expenses to see your breakdown.</div>}
        </article>
      </section>
      <section className="panel savings-analysis"><div className="panel-header"><div><span className="eyebrow">WHAT YOU'RE KEEPING</span><h2>Monthly savings rhythm</h2></div><span className="savings-caption">Income minus expenses</span></div>
        {visibleRows.length ? <div className="savings-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={visibleRows.map((item) => ({ ...item, savings: item.income - item.expenses }))} margin={{ top: 8, right: 12, left: -17, bottom: 0 }}><defs><linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#73ae86" stopOpacity={0.25} /><stop offset="100%" stopColor="#73ae86" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#edf0ed" strokeDasharray="3 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#929a95', fontSize: 11 }} dy={8} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#929a95', fontSize: 10 }} tickFormatter={(value) => `$${value / 1000}k`} /><Tooltip formatter={(value) => [currency(value), 'Net savings']} contentStyle={{ borderRadius: 10, border: '1px solid #e8ede8', fontSize: 12 }} /><Area type="monotone" dataKey="savings" name="Net savings" stroke="#438b69" strokeWidth={2.5} fill="url(#savingsGradient)" /></AreaChart></ResponsiveContainer></div> : <div className="empty-chart">No savings data yet.</div>}
      </section>
    </div>
  )
}
