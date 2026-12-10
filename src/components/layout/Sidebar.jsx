import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ArrowLeftRight, PiggyBank, ChartNoAxesCombined, Sparkles, Leaf, ChevronLeft, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/budgets', label: 'Budgets & goals', icon: PiggyBank },
  { to: '/reports', label: 'Reports', icon: ChartNoAxesCombined },
  { to: '/insights', label: 'AI insights', icon: Sparkles, badge: 'NEW' },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="mobile-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><Leaf size={19} strokeWidth={2.5} /></div>
          <span className="brand-name">verdant<span>.</span></span>
          <button className="icon-button mobile-close" onClick={onClose} aria-label="Close menu"><X size={18} /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">A</div>
          <div className="workspace-copy"><strong>Alex Morgan</strong><span>Personal workspace</span></div>
          <ChevronLeft size={15} className="workspace-chevron" />
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>{badge && <small>{badge}</small>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon"><Sparkles size={16} /></div>
            <strong>A little progress, every day.</strong>
            <p>Your financial future is built one thoughtful choice at a time.</p>
            <span className="tip-foot">YOU'RE DOING GREAT <span>✦</span></span>
          </div>
          <div className="sidebar-footer"><div className="avatar avatar-small">AM</div><div><strong>Alex Morgan</strong><span>Personal account</span></div><span className="account-dots" aria-hidden="true">···</span></div>
        </div>
      </aside>
    </>
  )
}
