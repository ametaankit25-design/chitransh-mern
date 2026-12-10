import { useEffect } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, CircleDollarSign } from 'lucide-react'
import { currency } from '../../utils/calculations'

const icons = { balance: CircleDollarSign, income: ArrowDownRight, expenses: ArrowUpRight, savings: CircleDollarSign }

export default function StatCard({ title, amount, change, tone, note, index = 0 }) {
  const Icon = icons[tone] || CircleDollarSign
  const isPositive = tone === 'income' || tone === 'savings' || tone === 'balance'
  const animatedAmount = useMotionValue(0)
  const formattedAmount = useTransform(animatedAmount, (value) => currency(value))

  useEffect(() => {
    const animation = animate(animatedAmount, Number(amount) || 0, { duration: 0.8, delay: index * 0.06, ease: 'easeOut' })
    return () => animation.stop()
  }, [amount, animatedAmount, index])

  return (
    <motion.article className={`stat-card stat-${tone}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07, duration: 0.35 }}>
      <div className="stat-top"><span>{title}</span><div className={`stat-icon ${tone}`}><Icon size={17} /></div></div>
      <motion.div className="stat-amount">{formattedAmount}</motion.div>
      <div className="stat-bottom"><span className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>{change}</span><span>{note}</span></div>
    </motion.article>
  )
}
