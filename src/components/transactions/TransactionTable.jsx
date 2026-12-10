import { ArrowDownLeft, ArrowUpRight, MoreHorizontal } from 'lucide-react'
import { currency, formatDate } from '../../utils/calculations'

const categoryColors = {
  Housing: 'lavender', Groceries: 'green', Dining: 'orange', Transport: 'blue',
  Health: 'pink', Entertainment: 'purple', Shopping: 'yellow', Travel: 'teal',
  Education: 'blue', Salary: 'green', Freelance: 'teal', Investments: 'purple',
  Gift: 'pink', Other: 'gray',
}

export function CategoryTag({ category }) {
  return <span className={`category-tag ${categoryColors[category] || 'gray'}`}><i />{category}</span>
}

export default function TransactionTable({ transactions, onEdit, onDelete, compact = false }) {
  if (!transactions.length) return <div className="empty-state"><div className="empty-icon"><ArrowDownLeft size={21} /></div><strong>No transactions to show</strong><p>Try adjusting your filters, or add your first transaction.</p></div>
  return (
    <div className="table-scroll"><table className="transaction-table">
      <thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th className="amount-cell">AMOUNT</th>{!compact && <th className="action-cell"> </th>}</tr></thead>
      <tbody>{transactions.map((item) => {
        const income = item.type === 'income'
        return <tr key={item.id}>
          <td><div className="transaction-name"><span className={`transaction-type-icon ${income ? 'income' : 'expense'}`}>{income ? <ArrowDownLeft size={15} /> : <ArrowUpRight size={15} />}</span><div><strong>{item.title}</strong><span>{income ? 'Income' : 'Expense'}</span></div></div></td>
          <td><CategoryTag category={item.category} /></td>
          <td className="date-cell">{formatDate(item.date)}</td>
          <td className={`amount-cell amount ${income ? 'positive-amount' : ''}`}>{income ? '+' : '−'}{currency(item.amount)}</td>
          {!compact && <td className="action-cell"><div className="row-actions"><button className="text-action" onClick={() => onEdit(item)}>Edit</button><button className="text-action delete-action" onClick={() => onDelete(item.id)} aria-label={`Delete ${item.title}`}><MoreHorizontal size={18} /></button></div></td>}
        </tr>
      })}</tbody>
    </table></div>
  )
}
