import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Edit2, Search, Trash2 } from 'lucide-react';
import { Transaction } from '../../../domain/entities/Transaction';
import { Card } from '../common/Card';
import Pagination from '../common/Pagination';
import { useModal } from '../../../application/hooks/useModal';
import { ConfirmationModal } from '../common/ConfirmationModal';

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
  formatCurrency: (amount: number) => string;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  onEdit,
  onDelete,
  formatCurrency
}) => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const { isOpen, openModal, closeModal } = useModal();
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    setTransactionToDelete(id);
    openModal();
  };

  const confirmDelete = () => {
    if (transactionToDelete) {
      onDelete(transactionToDelete);
      setTransactionToDelete(null);
    }
    closeModal();
  };

  const [dateRange] = useState({
    startDate: '',
    endDate: '',
    period: 'all' // all, week, month, custom
  });

  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'date',
    direction: 'descending'
  });

  const handleSort = (key: keyof Transaction) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Filter transactions based on date range
  const getFilteredTransactions = () => {
    let filtered = transactions;

    // Apply date filter
    if (dateRange.period !== 'all') {
      const now = new Date();
      let startDate = new Date();
      let endDate = new Date();

      switch (dateRange.period) {
        case 'week':
          startDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          startDate.setMonth(now.getMonth() - 1);
          break;
        case 'custom':
          if (dateRange.startDate) startDate = new Date(dateRange.startDate);
          if (dateRange.endDate) endDate = new Date(dateRange.endDate);
          break;
        default:
          return filtered;
      }

      filtered = filtered.filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate >= startDate && transactionDate <= endDate;
      });
    }

    // Apply search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(t =>
        t.recipient.toLowerCase().includes(searchLower) ||
        (t.phone && t.phone.toLowerCase().includes(searchLower)) ||
        t.type.toLowerCase().includes(searchLower) ||
        (t.reference && t.reference.toLowerCase().includes(searchLower)) ||
        t.date.includes(searchTerm) ||
        t.amount.toString().includes(searchTerm)
      );
    }

    return filtered;
  };

  const getSortedTransactions = () => {
    if (!sortConfig.key) return getFilteredTransactions();

    return [...getFilteredTransactions()].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof Transaction];
      const bValue = b[sortConfig.key as keyof Transaction];

      if (aValue === undefined || aValue === null) return 1;
      if (bValue === undefined || bValue === null) return -1;

      if (sortConfig.key === 'date') {
        const aDate = new Date(a.date + ' ' + a.time).getTime();
        const bDate = new Date(b.date + ' ' + b.time).getTime();
        if (aDate < bDate) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aDate > bDate) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        if (aValue.toLowerCase() < bValue.toLowerCase()) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue.toLowerCase() > bValue.toLowerCase()) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
  };

  const sortedTransactions = getSortedTransactions();

  // Export functions
  const exportCSV = () => {
    const headers = ['Date', 'Heure', 'Type', 'Destinataire', 'Téléphone', 'Montant', 'Frais', 'Solde', 'Référence'];
    const csvContent = [
      headers.join(';'),
      ...sortedTransactions.map(t => [
        t.date, t.time, t.type, t.recipient, t.phone,
        t.amount, t.fees, t.balance, t.reference
      ].join(';'))
    ].join('\n');

    downloadFile(csvContent, 'transactions.csv', 'text/csv');
  };

  const exportJSON = () => {
    const jsonContent = JSON.stringify(sortedTransactions, null, 2);
    downloadFile(jsonContent, 'transactions.json', 'application/json');
  };

  const exportTXT = () => {
    const txtContent = sortedTransactions.map(t =>
      `${t.date} ${t.time} | ${t.type} | ${t.recipient} | ${formatCurrency(t.amount)} | ${formatCurrency(t.fees)}`
    ).join('\n');
    downloadFile(txtContent, 'transactions.txt', 'text/plain');
  };

  const downloadFile = (content: string, filename: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowExportDropdown(false);
  };

  // Helper function to render sort icon
  const renderSortIcon = (columnKey: keyof Transaction) => {
    if (sortConfig.key !== columnKey) {
      return (
        <svg className="w-3 h-3 ml-1.5 opacity-50" fill="currentColor" viewBox="0 0 24 24" >
          <path d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
        </svg>
      );
    }

    if (sortConfig.direction === 'ascending') {
      return (
        <svg className="w-3 h-3 ml-1.5 text-blue-600" fill="currentColor" viewBox="0 0 24 24" >
          <path d="M8.25 9L12 5.25 15.75 9" />
        </svg>
      );
    }

    return (
      <svg className="w-3 h-3 ml-1.5 text-blue-600" fill="currentColor" viewBox="0 0 24 24" >
        <path d="M8.25 15L12 18.75 15.75 15" />
      </svg>
    );
  };

  // Pagination
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, sortedTransactions.length);
  const paginatedTransactions = sortedTransactions.slice(startIndex, endIndex);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showExportDropdown && !(event.target as HTMLElement).closest('.relative')) {
        setShowExportDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showExportDropdown]);

  return (
    <div>
      <Card className='mt-4'>
        {/* Table Header with Search and Export */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">{t('transactions_count', { count: sortedTransactions.length })}</h2>
            <div className="text-sm text-gray-500">
              {t('showing_entries', { start: startIndex + 1, end: endIndex, total: sortedTransactions.length })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-4 h-4 text-gray-500" />
              </div>
              <input
                type="text"
                placeholder={t('search')}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // Reset to first page when searching
                }}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Items per page */}
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-500">{t('entries_per_page')}</span>

            {/* Export Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowExportDropdown(!showExportDropdown)}
                className="flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100"
              >
                <Download className="w-4 h-4 mr-2" />
                {t('export_as')}
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showExportDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-2">
                    <button
                      onClick={exportCSV}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2 2 2 0 0 0 2 2h12a2 2 0 0 0 2-2 2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2V4a2 2 0 0 0-2-2h-7Z" clipRule="evenodd" />
                      </svg>
                      {t('export_csv')}
                    </button>
                    <button
                      onClick={exportJSON}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7Z" clipRule="evenodd" />
                      </svg>
                      {t('export_json')}
                    </button>
                    <button
                      onClick={exportTXT}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7Z" clipRule="evenodd" />
                      </svg>
                      {t('export_txt')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('date')}>
                  <div className="flex items-center">
                    {t('date_time')}
                    {renderSortIcon('date')}
                  </div>
                </th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('type')}>
                  <div className="flex items-center">
                    {t('type')}
                    {renderSortIcon('type')}
                  </div>
                </th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('recipient')}>
                  <div className="flex items-center">
                    {t('recipient')}
                    {renderSortIcon('recipient')}
                  </div>
                </th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('amount')}>
                  <div className="flex items-center">
                    {t('amount')}
                    {renderSortIcon('amount')}
                  </div>
                </th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('fees')}>
                  <div className="flex items-center">
                    {t('fees')}
                    {renderSortIcon('fees')}
                  </div>
                </th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('balance')}>
                  <div className="flex items-center">
                    {t('balance')}
                    {renderSortIcon('balance')}
                  </div>
                </th>
                <th scope="col" className="px-4 py-3">
                  <span className="sr-only">{t('actions')}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedTransactions.map((transaction) => (
                <tr key={transaction.id} className="bg-white border-b hover:bg-gray-50 cursor-pointer">
                  <td className="px-4 py-3">
                    <div>
                      <div className="font-medium text-gray-900">{transaction.date}</div>
                      <div className="text-sm text-gray-500">{transaction.time}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${transaction.amount > 0
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                      }`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <div className="font-medium text-gray-900">{transaction.recipient}</div>
                      <div className="text-sm text-gray-500">{transaction.phone}</div>
                    </div>
                  </td>
                  <td className={`px-4 py-3 font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                    {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-4 py-3 text-orange-600 font-medium">
                    {formatCurrency(transaction.fees)}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {formatCurrency(transaction.balance)}
                  </td>
                  <td className="px-4 py-3 flex items-center justify-end">
                    <button
                      onClick={() => onEdit(transaction)}
                      className="text-blue-600 hover:text-blue-800 mr-2 p-1"
                      title={t('edit')}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(transaction.id)}
                      className="text-red-600 hover:text-red-800 p-1"
                      title={t('delete')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </Card>
      <Pagination transactions={transactions} currentPage={currentPage} setCurrentPage={setCurrentPage} itemsPerPage={itemsPerPage} backgroundColor={'white'} />
      <ConfirmationModal
        isOpen={isOpen}
        onClose={closeModal}
        onConfirm={confirmDelete}
        title={t('delete_transaction')}
        message={t('delete_confirmation')}
      />
    </div>
  );
};

