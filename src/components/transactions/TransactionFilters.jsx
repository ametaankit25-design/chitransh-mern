import { Search, SlidersHorizontal, X } from 'lucide-react'
import { expenseCategories, incomeCategories } from '../../data/mockTransactions'

export default function TransactionFilters({ filters, onChange, onClear, resultCount }) {
  const hasFilters = Object.values(filters).some(Boolean)
  return (
    <div className="filter-toolbar">
      <label className="search-field"><Search size={17} /><input placeholder="Search transactions..." value={filters.search} onChange={(event) => onChange('search', event.target.value)} /></label>
      <div className="filter-selects"><span className="filter-icon"><SlidersHorizontal size={15} /> FILTER</span>
        <select value={filters.type} onChange={(event) => onChange('type', event.target.value)} aria-label="Filter by type"><option value="">All types</option><option value="income">Income</option><option value="expense">Expenses</option></select>
        <select value={filters.category} onChange={(event) => onChange('category', event.target.value)} aria-label="Filter by category"><option value="">All categories</option>{[...new Set([...expenseCategories, ...incomeCategories])].map((category) => <option key={category}>{category}</option>)}</select>
        <input aria-label="From date" title="From date" type="date" value={filters.from} onChange={(event) => onChange('from', event.target.value)} />
        <input aria-label="To date" title="To date" type="date" value={filters.to} onChange={(event) => onChange('to', event.target.value)} />
      </div>
      {hasFilters && <button className="clear-filters" onClick={onClear}><X size={14} />Clear</button>}
      <span className="result-count">{resultCount} entries</span>
    </div>
  )
}
