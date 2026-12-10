import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, Menu, Search, ChevronDown } from 'lucide-react'

const pageNames = {
  '/': ['Good morning, Alex', 'Here’s your money, at a glance.'],
  '/transactions': ['Transactions', 'A clear picture of where it all goes.'],
  '/budgets': ['Budgets & goals', 'Make room for what matters most.'],
  '/reports': ['Financial reports', 'The bigger picture, made clearer.'],
  '/insights': ['Your money, understood.', 'Thoughtful insights for what comes next.'],
}

export default function Navbar({ onMenu }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [title, subtitle] = pageNames[pathname] || pageNames['/']
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })

  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></button>
      <div className="topbar-title"><h1>{title}</h1><p>{subtitle}</p></div>
      <div className="topbar-actions">
        <div className="date-chip"><span className="date-dot" />{today}<ChevronDown size={14} /></div>
        <button className="icon-button search-trigger" onClick={() => navigate('/transactions')} aria-label="Search transactions"><Search size={18} /></button>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
        <div className="avatar avatar-top">AM</div>
      </div>
    </header>
  )
}
