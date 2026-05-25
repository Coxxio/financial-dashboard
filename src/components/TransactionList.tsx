import { useState } from 'react';
import type { Transaction } from '../types/index.ts';
import { useTransactionStore, useFilteredTransactions } from '../store/transactionStore';
import { formatCurrency, formatDate, CATEGORY_COLORS } from '../utils/index.ts';
import { TransactionForm } from './TransactionForm';

export function TransactionList() {
  const deleteTransaction = useTransactionStore((s) => s.deleteTransaction);
  const filtered = useFilteredTransactions();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const sorted = [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  function handleEdit(txn: Transaction) {
    setEditing(txn);
    setShowForm(true);
  }

  function handleClose() {
    setShowForm(false);
    setEditing(null);
  }

  return (
    <>
      <div className="bg-[--bg-card] rounded-xl shadow-card border border-[--border] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border]">
          <h2 className="text-base font-display font-bold text-[--text-primary]">
            Transacciones
            <span className="ml-2 text-sm font-normal text-[--text-muted]">
              ({sorted.length})
            </span>
          </h2>
          <button
            onClick={() => setShowForm(true)}
            className="h-9 px-4 rounded-lg bg-[--accent] text-white text-sm font-medium hover:bg-[--accent-dim] transition-colors flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Nueva
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[--border] bg-[--bg]">
                <th className="text-left px-5 py-3 font-medium text-[--text-muted] text-xs uppercase tracking-wider">Fecha</th>
                <th className="text-left px-5 py-3 font-medium text-[--text-muted] text-xs uppercase tracking-wider">Título</th>
                <th className="text-left px-5 py-3 font-medium text-[--text-muted] text-xs uppercase tracking-wider">Categoría</th>
                <th className="text-right px-5 py-3 font-medium text-[--text-muted] text-xs uppercase tracking-wider">Monto</th>
                <th className="text-center px-5 py-3 font-medium text-[--text-muted] text-xs uppercase tracking-wider">Tipo</th>
                <th className="text-right px-5 py-3 font-medium text-[--text-muted] text-xs uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {sorted.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-[--text-muted]">
                    No hay transacciones para este período
                  </td>
                </tr>
              )}
              {sorted.map((txn) => (
                <tr key={txn.id} className="border-b border-[--border] hover:bg-[--bg-hover] transition-colors">
                  <td className="px-5 py-3.5 text-[--text-secondary] whitespace-nowrap">
                    {formatDate(txn.date)}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-[--text-primary]">
                    {txn.title}
                    {txn.note && (
                      <span className="block text-xs text-[--text-muted] mt-0.5">{txn.note}</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${CATEGORY_COLORS[txn.category] || '#94a3b8'}18`,
                        color: CATEGORY_COLORS[txn.category] || '#94a3b8',
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: CATEGORY_COLORS[txn.category] || '#94a3b8' }}
                      />
                      {txn.category}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono-custom font-medium">
                    <span className={txn.type === 'income' ? 'text-[--accent]' : 'text-[--text-primary]'}>
                      {formatCurrency(txn.amount)}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                        txn.type === 'income'
                          ? 'bg-[--accent]/10 text-[--accent]'
                          : 'bg-[--red]/10 text-[--red]'
                      }`}
                    >
                      {txn.type === 'income' ? 'Ingreso' : 'Gasto'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleEdit(txn)}
                        className="w-8 h-8 rounded-lg hover:bg-[--bg-hover] flex items-center justify-center text-[--text-muted] hover:text-[--blue] transition-colors"
                        title="Editar"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => deleteTransaction(txn.id)}
                        className="w-8 h-8 rounded-lg hover:bg-[--bg-hover] flex items-center justify-center text-[--text-muted] hover:text-[--red] transition-colors"
                        title="Eliminar"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && <TransactionForm key={editing?.id ?? 'new'} editing={editing} onClose={handleClose} />}
    </>
  );
}
