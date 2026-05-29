import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  CreditCard, 
  Plus, 
  Edit2, 
  Trash2, 
  Search, 
  RefreshCw, 
  Filter, 
  Calendar, 
  FileText, 
  ArrowUpRight,
  TrendingUp,
  Tag,
  DollarSign,
  Briefcase,
  AlertCircle
} from 'lucide-react';
import { 
  getExpenses, 
  addExpense, 
  updateExpense, 
  deleteExpense 
} from '../services/sheetService';
import { Expense } from '../types';
import AdminPinModal from './AdminPinModal';
import Spinner from './Spinner';

interface ExpensesModuleProps {
  setToast: (toast: { message: string; type: 'success' | 'error' | 'info' } | null) => void;
}

export const ExpensesModule: React.FC<ExpensesModuleProps> = ({ setToast }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  
  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  
  // Pin states
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [pinAction, setPinAction] = useState<'update' | 'delete' | null>(null);
  const [targetExpense, setTargetExpense] = useState<Expense | null>(null);

  // Form Fields State
  const [formData, setFormData] = useState<Omit<Expense, 'id'>>({
    category: 'Core Operations',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  // Default Categories
  const categories = [
    'Salary Payouts',
    'Core Operations',
    'Classroom Supplies',
    'Infrastructure & Maintenance',
    'Events & Celebrations',
    'Transport & Fuel',
    'Utilities & Bills',
    'Others'
  ];

  // Fetch expenses
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (err: any) {
      setToast({
        message: err?.message || 'Failed to fetch financial expenses.',
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  }, [setToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Clean raw amounts and formats for display
  const cleanAmount = (amt: any): number => {
    if (typeof amt === 'number') return amt;
    if (!amt) return 0;
    return parseFloat(String(amt).replace(/[^0-9.]/g, '')) || 0;
  };

  const formatRupees = (amt: any) => {
    const val = cleanAmount(amt);
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Stats Calculations
  const stats = useMemo(() => {
    let total = 0;
    let highest = 0;
    let currentMonthTotal = 0;
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-indexed

    expenses.forEach(e => {
      const amt = cleanAmount(e.amount);
      total += amt;
      
      if (amt > highest) {
        highest = amt;
      }

      try {
        const eDate = new Date(e.date);
        if (eDate.getFullYear() === currentYear && eDate.getMonth() === currentMonth) {
          currentMonthTotal += amt;
        }
      } catch (err) {}
    });

    const average = expenses.length ? total / expenses.length : 0;

    return {
      total,
      highest,
      currentMonthTotal,
      average
    };
  }, [expenses]);

  // Handle Search and Filtering
  const filteredExpenses = useMemo(() => {
    return expenses.filter(e => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        e.category?.toLowerCase().includes(query) || 
        e.description?.toLowerCase().includes(query) || 
        e.date?.toLowerCase().includes(query);

      const matchesCategory = categoryFilter === 'all' || e.category === categoryFilter;

      return matchesSearch && matchesCategory;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [expenses, searchQuery, categoryFilter]);

  // Open Form modal
  const handleOpenCreate = () => {
    setFormMode('create');
    setEditingId(null);
    setFormData({
      category: 'Core Operations',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      description: ''
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (expense: Expense) => {
    setFormMode('edit');
    setEditingId(expense.id);
    setFormData({
      category: expense.category || 'Core Operations',
      amount: String(cleanAmount(expense.amount)),
      date: expense.date ? expense.date.split('T')[0] : new Date().toISOString().split('T')[0],
      description: expense.description || ''
    });
    setIsFormOpen(true);
  };

  const handleOpenDelete = (expense: Expense) => {
    setTargetExpense(expense);
    setPinAction('delete');
    setIsPinModalOpen(true);
  };

  // Form Submission
  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || !formData.amount || !formData.date) {
      setToast({ message: 'Category, Amount, and Date are strictly mandatory data fields.', type: 'error' });
      return;
    }

    const numericAmount = parseFloat(String(formData.amount));
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setToast({ message: 'Expense Amount must be a valid positive number.', type: 'error' });
      return;
    }

    const submissionPayload = {
      ...formData,
      amount: numericAmount
    };

    if (formMode === 'create') {
      setIsLoading(true);
      setIsFormOpen(false);
      try {
        const item = await addExpense(submissionPayload);
        setExpenses(prev => [item, ...prev]);
        setToast({ message: 'Expense record tracked successfully!', type: 'success' });
      } catch (err: any) {
        setToast({ message: err?.message || 'Error occurred while saving expense.', type: 'error' });
      } finally {
        setIsLoading(false);
      }
    } else {
      // Edit requires PIN verification
      setPinAction('update');
      setIsPinModalOpen(true);
      setIsFormOpen(false);
    }
  };

  // Process PIN Actions
  const handlePinConfirm = async (pin: string) => {
    setIsPinModalOpen(false);
    setIsLoading(true);

    const numericAmount = parseFloat(String(formData.amount));

    if (pinAction === 'update' && editingId) {
      try {
        const updatedObj: Expense = {
          id: editingId,
          ...formData,
          amount: numericAmount
        };
        const result = await updateExpense(updatedObj, pin);
        setExpenses(prev => prev.map(e => e.id === editingId ? result : e));
        setToast({ message: 'Expense record updated successfully!', type: 'success' });
      } catch (err: any) {
        setToast({ message: err?.message || 'Authorization failed or update rejected.', type: 'error' });
      } finally {
        setEditingId(null);
        setPinAction(null);
        setIsLoading(false);
      }
    } else if (pinAction === 'delete' && targetExpense) {
      try {
        await deleteExpense(targetExpense.id, pin);
        setExpenses(prev => prev.filter(e => e.id !== targetExpense.id));
        setToast({ message: 'Expense record deleted from system!', type: 'success' });
      } catch (err: any) {
        setToast({ message: err?.message || 'Authorization failed or deletion rejected.', type: 'error' });
      } finally {
        setTargetExpense(null);
        setPinAction(null);
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">Expenses & Expenditures</h2>
          <p className="text-sm text-slate-500">Track and manage financial outflows, salaries, bills, and core school overheads.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            disabled={isLoading}
            className="p-2 text-slate-600 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-all cursor-pointer disabled:opacity-50"
            title="Refresh Data"
            id="refresh-expenses-btn"
          >
            <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-4 py-2.5 rounded-xl text-sm transition-all shadow-sm cursor-pointer"
            id="add-expense-btn"
          >
            <Plus size={16} />
            <span>Record Expense</span>
          </button>
        </div>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Expenditures', val: formatRupees(stats.total), desc: 'Aggregated Outflows', bg: 'bg-rose-50 border-rose-100 text-rose-700' },
          { label: 'This Month Outflow', val: formatRupees(stats.currentMonthTotal), desc: 'Current Billing Period', bg: 'bg-amber-50 border-amber-100 text-amber-700' },
          { label: 'Highest Overhead', val: formatRupees(stats.highest), desc: 'Max Individual Ledger', bg: 'bg-indigo-50 border-indigo-100 text-indigo-700' },
          { label: 'Average Transaction', val: formatRupees(stats.average), desc: 'Average cost per item', bg: 'bg-slate-50 border-slate-100 text-slate-700' },
        ].map((st, i) => (
          <div key={i} className={`p-5 rounded-2xl border bg-white shadow-xs flex flex-col justify-between`}>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{st.label}</p>
              <p className="text-2xl font-bold mt-1 text-slate-800">{st.val}</p>
            </div>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full inline-block ${st.bg.split(' ')[2]}`} />
              {st.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search by category, description, date..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400 transition-all bg-slate-50/50"
            id="expense-search-input"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="py-2 pl-3 pr-8 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-slate-400 transition-all text-slate-700 font-medium"
            id="expense-category-filter"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Expense Ledger Grid/Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="py-24 flex items-center justify-center">
            <Spinner size={32} />
          </div>
        ) : filteredExpenses.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
              <CreditCard className="text-slate-400" size={20} />
            </div>
            <h3 className="text-sm font-semibold text-slate-800">No Expenses Found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              {searchQuery || categoryFilter !== 'all' 
                ? 'Try adjusting your search criteria or filter options.' 
                : 'Click "Record Expense" to register your first expenditure record.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="py-3 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="py-3 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Category</th>
                  <th className="py-3 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Description</th>
                  <th className="py-3 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Amount</th>
                  <th className="py-3 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredExpenses.map((exp) => {
                  // Standard formatting of clean Date
                  let displayDate = exp.date;
                  try {
                    const parsedDate = new Date(exp.date);
                    if (!isNaN(parsedDate.getTime())) {
                      displayDate = parsedDate.toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      });
                    }
                  } catch (e) {}

                  return (
                    <tr key={exp.id} className="hover:bg-slate-50/40 transition-all">
                      <td className="py-4 px-6 text-sm font-medium text-slate-700 align-middle whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-slate-400" />
                          <span>{displayDate}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 align-middle">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/50">
                          <Tag size={10} className="text-slate-500" />
                          {exp.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-600 text-sm align-middle">
                        <div className="max-w-[320px] truncate" title={exp.description}>
                          {exp.description || <span className="text-slate-300 italic">No description provided</span>}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-800 font-bold text-sm text-right align-middle whitespace-nowrap">
                        {formatRupees(exp.amount)}
                      </td>
                      <td className="py-4 px-6 text-center align-middle whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(exp)}
                            className="p-1 px-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all cursor-pointer text-xs flex items-center gap-1"
                            title="Edit Record"
                          >
                            <Edit2 size={13} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleOpenDelete(exp)}
                            className="p-1 px-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-all cursor-pointer text-xs flex items-center gap-1"
                            title="Delete Record"
                          >
                            <Trash2 size={13} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Slider Drawer Form for Add / Edit */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div 
            onClick={() => setIsFormOpen(false)}
            className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs transition-opacity"
          />

          {/* Sheet Canvas container */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-slide-in">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900">
                  {formMode === 'create' ? 'Record School Expense' : 'Modify Expense Record'}
                </h3>
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1 bg-slate-50 hover:bg-slate-100 rounded-full transition-all cursor-pointer"
                >
                  <Plus size={20} className="rotate-45" />
                </button>
              </div>

              <form onSubmit={handleSaveForm} className="space-y-4" id="expense-tracking-form">
                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Expenses Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm bg-slate-50 focus:outline-none focus:border-slate-400 transition-all font-medium"
                    required
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Overhead Amount (INR ₹) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">₹</span>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 15000"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="w-full pl-8 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-400 transition-all font-semibold"
                      required
                      min="1"
                    />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Transaction Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-slate-400 transition-all font-medium"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Expenditure Details / Remarks
                  </label>
                  <textarea
                    placeholder="Brief description of the purchase or payout receipts..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm h-28 focus:outline-none focus:border-slate-400 transition-all resize-none"
                  />
                </div>
              </form>
            </div>

            <div className="border-t border-slate-100 pt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="flex-1 py-3 border border-slate-200 rounded-xl font-medium text-slate-700 text-sm hover:bg-slate-50 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="expense-tracking-form"
                className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition-all cursor-pointer shadow-xs"
              >
                {formMode === 'create' ? 'Save Ledger' : 'Authorize Update'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pin Authorization Access Verification Modal */}
      <AdminPinModal
        isOpen={isPinModalOpen}
        onConfirm={handlePinConfirm}
        onCancel={() => {
          setIsPinModalOpen(false);
          setPinAction(null);
          setTargetExpense(null);
        }}
        title={`Authorize Expense administrative action`}
      />
    </div>
  );
};
