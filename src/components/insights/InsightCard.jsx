import { motion } from 'framer-motion'

export default function InsightCard({ icon: Icon, title, label, tone = 'green', children, className = '' }) {
  return (
    <motion.article className={`insight-card ${className}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <div className="insight-card-head"><div className={`insight-icon ${tone}`}><Icon size={17} /></div><span className={`insight-label ${tone}`}>{label}</span></div>
      <h3>{title}</h3>
      {children}
    </motion.article>
  )
}
