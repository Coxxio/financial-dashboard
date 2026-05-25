import { useState } from 'react';
import type { Transaction, TransactionType, Category } from '../types/index.ts';
import { useTransactionStore } from '../store/transactionStore';

const CATEGORIES: Category[] = [
  'Hogar', 'Alimentos', 'Alimentos', 'Entretenimiento',
  'Salud', 'Compras', 'Educacion', 'Utilidades', 'Ahorros', 'Otros',
];

interface TransactionFormProps {
  editing: Transaction | null;
  onClose: () => void;
}

export function TransactionForm({ editing, onClose }: TransactionFormProps) {
  const addTransaction = useTransactionStore((s) => s.addTransaction);
  const updateTransaction = useTransactionStore((s) => s.updateTransaction);

  const [title, setTitle] = useState(editing?.title ?? '');
  const [amount, setAmount] = useState(editing ? String(editing.amount) : '');
  const [type, setType] = useState<TransactionType>(editing?.type ?? 'expense');
  const [category, setCategory] = useState<Category>(editing?.category ?? 'Otros');
  const [date, setDate] = useState(editing ? editing.date.slice(0, 10) : new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState(editing?.note ?? '');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!title || !parsed || parsed <= 0) return;

    const data = {
      title,
      amount: parsed,
      type,
      category,
      date: new Date(date).toISOString(),
      note: note || undefined,
    };

    if (editing) {
      updateTransaction(editing.id, data);
    } else {
      addTransaction(data);
    }
    onClose();
  }

  function handleClose() {
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={handleClose}>
      <div
        className="bg-[--bg-card] rounded-2xl shadow-lg-card border border-[--border] w-full max-w-md mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[--border]">
          <h2 className="text-lg font-display font-bold text-[--text-primary]">
            {editing ? 'Editar transacción' : 'Nueva transacción'}
          </h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg hover:bg-[--bg-hover] flex items-center justify-center text-[--text-muted]"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[--text-secondary] mb-1">Título</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Salario mensual"
              className="w-full h-10 px-3 rounded-lg bg-[--bg] border border-[--border] text-sm text-[--text-primary] placeholder:text-[--text-muted] focus:outline-none focus:ring-2 focus:ring-[--accent]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[--text-secondary] mb-1">Monto</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full h-10 px-3 rounded-lg bg-[--bg] border border-[--border] text-sm text-[--text-primary] placeholder:text-[--text-muted] focus:outline-none focus:ring-2 focus:ring-[--accent]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[--text-secondary] mb-1">Tipo</label>
              <div className="flex h-10 rounded-lg bg-[--bg] border border-[--border] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={`flex-1 text-sm font-medium transition-colors ${
                    type === 'expense'
                      ? 'bg-[--red] text-white'
                      : 'text-[--text-secondary] hover:text-[--text-primary]'
                  }`}
                >
                  Gasto
                </button>
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={`flex-1 text-sm font-medium transition-colors ${
                    type === 'income'
                      ? 'bg-[--accent] text-white'
                      : 'text-[--text-secondary] hover:text-[--text-primary]'
                  }`}
                >
                  Ingreso
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[--text-secondary] mb-1">Categoría</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full h-10 px-3 rounded-lg bg-[--bg] border border-[--border] text-sm text-[--text-primary] focus:outline-none focus:ring-2 focus:ring-[--accent]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[--text-secondary] mb-1">Fecha</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-[--bg] border border-[--border] text-sm text-[--text-primary] focus:outline-none focus:ring-2 focus:ring-[--accent]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[--text-secondary] mb-1">Nota (opcional)</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Nota adicional..."
              className="w-full px-3 py-2 rounded-lg bg-[--bg] border border-[--border] text-sm text-[--text-primary] placeholder:text-[--text-muted] focus:outline-none focus:ring-2 focus:ring-[--accent] resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 h-10 rounded-lg border border-[--border] text-sm font-medium text-[--text-secondary] hover:bg-[--bg-hover] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 h-10 rounded-lg bg-[--accent] text-white text-sm font-medium hover:bg-[--accent-dim] transition-colors"
            >
              {editing ? 'Guardar cambios' : 'Agregar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
