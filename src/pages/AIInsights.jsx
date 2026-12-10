import { Activity, ArrowDownRight, ArrowUpRight, BellRing, Brain, CheckCircle2, CircleDollarSign, Lightbulb, PiggyBank, ShieldAlert, Sparkles, Target, TrendingDown, TrendingUp } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import InsightCard from '../components/insights/InsightCard'
import { useFinance } from '../context/FinanceContext'
import { generateInsights } from '../utils/insightsEngine'
import { currency } from '../utils/calculations'

export default function AIInsights() {
  const { transactions, budgets, goals } = useFinance()
  const insights = generateInsights(transactions, budgets, goals)
  const change = insights.spendingChange.change
  const isUp = change > 0
  const trendIcon = isUp ? TrendingUp : TrendingDown
  const hasData = transactions.some((item) => item.type === 'expense')
  const alerts = [...insights.budgetAlerts.overBudget, ...insights.budgetAlerts.approaching]

  return (
    <div className="page-stack insights-page">
      <section className="insights-hero"><div className="insights-hero-text"><span className="welcome-kicker"><Sparkles size={13} /> YOUR PERSONAL MONEY BRIEFING</span><h2>Clarity looks <em>good on you.</em></h2><p>A few patterns from your money lately — no judgement, just a little perspective.</p><div className="ai-disclaimer"><span className="ai-pulse" />Based on your activity · Updated just now</div></div><div className="hero-orbit"><div className="orbit-ring orbit-ring-one" /><div className="orbit-ring orbit-ring-two" /><div className="orbit-core"><Brain size={28} /></div><span className="orbit-spark spark-one">✦</span><span className="orbit-spark spark-two">✳</span></div></section>
      {!hasData && <div className="empty-state panel"><div className="empty-icon"><Sparkles size={21} /></div><strong>Your insights are taking shape</strong><p>Add a few expenses and we’ll look for trends in your spending.</p></div>}
      <section className="insight-grid">
        <InsightCard icon={Activity} title="Your most-used categories" label="SPENDING HABITS" tone="green" className="insight-category-card">
          {insights.commonCategories.length ? <div className="common-category-list">{insights.commonCategories.slice(0, 4).map((item, index) => { const total = insights.categories.reduce((sum, category) => sum + category.value, 0); return <div key={item.name} className="common-category-row"><span className="rank-number">0{index + 1}</span><div className="common-category-name"><strong>{item.name}</strong><div className="mini-track"><i style={{ width: `${total ? Math.round(item.value / total * 100) : 0}%` }} /></div></div><div className="common-category-value"><strong>{currency(item.value)}</strong><span>{item.count} {item.count === 1 ? 'entry' : 'entries'} · {total ? Math.round(item.value / total * 100) : 0}%</span></div></div> })}</div> : <div className="insight-empty">Your spending categories will show up here.</div>}
          <div className="insight-footnote">Ranked by how often a category appears in your transactions.</div>
        </InsightCard>
        <InsightCard icon={isUp ? ArrowUpRight : ArrowDownRight} title="A month-to-month check-in" label="SPENDING PATTERN" tone={isUp ? 'amber' : 'green'} className="spending-trend-card">
          <div className="trend-stat-row"><strong>{currency(insights.spendingChange.amount)}</strong><span className={`trend-change ${isUp ? 'up' : 'down'}`}>{change > 0 ? '+' : ''}{change}% <span>vs. last month</span></span></div>
          <div className="insight-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={insights.monthly}><defs><linearGradient id="insightGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={isUp ? '#e5a778' : '#63a77d'} stopOpacity={0.25} /><stop offset="100%" stopColor={isUp ? '#e5a778' : '#63a77d'} stopOpacity={0.01} /></linearGradient></defs><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#929a95', fontSize: 10 }} /><Tooltip formatter={(value) => [currency(value), 'Expenses']} /><Area dataKey="expenses" type="monotone" stroke={isUp ? '#d69a6e' : '#4b946c'} strokeWidth={2} fill="url(#insightGradient)" /></AreaChart></ResponsiveContainer></div>
          <p className="insight-explanation">{change > 0 ? `Spending is ${change}% higher than last month. A change in one category can often explain the difference.` : change < 0 ? `Nice work — spending is ${Math.abs(change)}% lower than last month. That's meaningful progress.` : 'Your spending is steady compared with last month.'}</p>
        </InsightCard>
        <InsightCard icon={alerts.some((item) => item.percentage >= 100) ? ShieldAlert : BellRing} title="Budget check-in" label="A GENTLE HEADS-UP" tone={insights.budgetAlerts.overBudget.length ? 'rose' : alerts.length ? 'amber' : 'green'}>
          {alerts.length ? <div className="alert-list">{alerts.slice(0, 4).map((item) => <div key={item.category} className={`alert-row ${item.percentage >= 100 ? 'over' : ''}`}><span className="alert-symbol">{item.percentage >= 100 ? '!' : '↗'}</span><div><strong>{item.category}</strong><span>{item.percentage >= 100 ? `${currency(Math.abs(item.remaining))} over this month's limit` : `${item.percentage}% used · ${currency(item.remaining)} left`}</span></div><span className="alert-percent">{item.percentage}%</span></div>)}</div> : <div className="all-clear"><CheckCircle2 size={24} /><strong>You're in a good place.</strong><span>No categories are close to their limit.</span></div>}
          <p className="insight-explanation">{insights.budgetAlerts.overBudget.length ? 'A small adjustment now can make the rest of the month feel easier.' : 'We’ll give you a nudge when a category gets close to its limit.'}</p>
        </InsightCard>
        <InsightCard icon={PiggyBank} title="Your goals are growing" label="FUTURE YOU" tone="purple">
          {insights.goals.length ? <div className="goal-insight-list">{insights.goals.slice(0, 3).map((goal) => <div key={goal.id} className="goal-insight-row"><div className="goal-insight-top"><strong>{goal.title}</strong><span>{goal.percentage}%</span></div><div className="progress-track"><div className="progress-fill goal-fill" style={{ width: `${goal.percentage}%` }} /></div><span>{goal.percentage === 100 ? 'You made it — take a moment to celebrate.' : `${currency(goal.remaining)} left to reach your goal`}</span></div>)}</div> : <div className="insight-empty">Create a savings goal to see your progress here.</div>}
          <p className="insight-explanation">Small, consistent contributions add up to something wonderful.</p>
        </InsightCard>
        <InsightCard icon={Lightbulb} title="A budget that fits real life" label="A THOUGHTFUL IDEA" tone="blue" className="recommendation-card">
          {insights.recommendations.length ? <div className="recommendation-list">{insights.recommendations.map((item) => <div key={item.category} className="recommendation-row"><div className="recommendation-row-top"><strong>{item.category}</strong><span>{item.currentBudget < item.suggestedBudget ? 'CONSIDER ADJUSTING' : 'ON TRACK'}</span></div><p>{item.explanation}</p><div className="recommendation-values"><span>Recent monthly average <strong>{currency(item.average)}</strong></span><span>Suggested limit <strong>{currency(item.suggestedBudget)}</strong></span></div></div>)}</div> : <div className="insight-empty">A few months of activity will help us suggest a budget that fits.</div>}
          <p className="insight-explanation">These ideas use your recent three-month average with a small buffer — you're always in control.</p>
        </InsightCard>
      </section>
      <section className="insight-bottom-note"><span className="bottom-note-icon"><CircleDollarSign size={17} /></span><p><strong>A note on these insights</strong> Everything here is calculated privately from your transactions on this device. No AI API, no financial advice — just helpful patterns to consider.</p><span className="bottom-note-spark">✳</span></section>
    </div>
  )
}
