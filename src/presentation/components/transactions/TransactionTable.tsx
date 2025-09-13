import React, { useEffect, useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Edit2, Search, Trash2 } from 'lucide-react';
import { Transaction } from '../../../domain/entities/Transaction';
import { Card } from '../common/Card';
import Pagination from '../common/Pagination';
import { useModal } from '../../../application/hooks/useModal';
import { ConfirmationModal } from '../common/ConfirmationModal';
import { Category } from '../../../infrastructure/api/apiClient';

interface TransactionTableProps {
  transactions: Transaction[];
  categories: Category[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
  formatCurrency: (amount: number) => string;
  // Pagination
  currentPage: number;
  setCurrentPage: (page: number) => void;
  itemsPerPage: number;
  setItemsPerPage: (limit: number) => void;
  totalCount: number;
  // Sorting and Filtering
  sortConfig: { key: string; direction: "asc" | "desc" };
  setSortConfig: (config: { key: string; direction: "asc" | "desc" }) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  categories,
  onEdit,
  onDelete,
  formatCurrency,
  currentPage,
  setCurrentPage,
  itemsPerPage,
  setItemsPerPage,
  totalCount,
  sortConfig,
  setSortConfig,
  searchTerm,
  setSearchTerm,
}) => {
  const { t } = useTranslation();
  const { isOpen, openModal, closeModal } = useModal();
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null);

  const categoryMap = useMemo(() => new Map(categories.map(c => [c.id, c])), [categories]);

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

  const [showExportDropdown, setShowExportDropdown] = useState(false);

  const handleSort = (key: string) => {
    const direction = (sortConfig.key === key && sortConfig.direction === 'asc') ? 'desc' : 'asc';
    setSortConfig({ key, direction });
  };

  const exportCSV = () => {
    const headers = ['Date', 'Heure', 'Type', 'Destinataire', 'Téléphone', 'Montant', 'Frais', 'Solde', 'Référence'];
    const csvContent = [
      headers.join(';'),
      ...transactions.map(t => {
        const categoryName = categoryMap.get(t.categoryId)?.name || 'N/A';
        return [t.date, t.time, categoryName, t.recipient, t.phone, t.amount, t.fees, t.balance, t.reference].join(';');
      })
    ].join('\n');
    downloadFile(csvContent, 'transactions.csv', 'text/csv');
  };

  const exportJSON = () => {
    const jsonContent = JSON.stringify(transactions, null, 2);
    downloadFile(jsonContent, 'transactions.json', 'application/json');
  };

  const exportTXT = () => {
    const txtContent = transactions.map(t => {
      const categoryName = categoryMap.get(t.categoryId)?.name || 'N/A';
      return `${t.date} ${t.time} | ${categoryName} | ${t.recipient} | ${formatCurrency(t.amount)} | ${formatCurrency(t.fees)}`;
    }).join('\n');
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

  const renderSortIcon = (columnKey: string) => {
    if (sortConfig.key !== columnKey) {
      return <svg className="w-3 h-3 ml-1.5 opacity-50" fill="currentColor" viewBox="0 0 24 24" ><path d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" /></svg>;
    }
    if (sortConfig.direction === 'asc') {
      return <svg className="w-3 h-3 ml-1.5 text-blue-600" fill="currentColor" viewBox="0 0 24 24" ><path d="M8.25 9L12 5.25 15.75 9" /></svg>;
    }
    return <svg className="w-3 h-3 ml-1.5 text-blue-600" fill="currentColor" viewBox="0 0 24 24" ><path d="M8.25 15L12 18.75 15.75 15" /></svg>;
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalCount);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showExportDropdown && !(event.target as HTMLElement).closest('.relative')) {
        setShowExportDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showExportDropdown]);

  return (
    <div>
      <Card className='mt-4'>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">{t('presentation.components.transactions.TransactionTable.transactions_count', { count: totalCount })}</h2>
            <div className="text-sm text-gray-500">{t('presentation.components.transactions.TransactionTable.showing_entries', { start: startIndex + 1, end: endIndex, total: totalCount })}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><Search className="w-4 h-4 text-gray-500" /></div>
              <input
                type="text"
                placeholder={t('presentation.components.transactions.TransactionTable.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={itemsPerPage}
              onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-500">{t('presentation.components.transactions.TransactionTable.entries_per_page')}</span>
            <div className="relative">
              <button onClick={() => setShowExportDropdown(!showExportDropdown)} className="flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100">
                <Download className="w-4 h-4 mr-2" />
                {t('presentation.components.transactions.TransactionTable.export_as')}
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </button>
              {showExportDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-2">
                    <button onClick={exportCSV} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2 2 2 0 0 0 2 2h12a2 2 0 0 0 2-2 2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2V4a2 2 0 0 0-2-2h-7Z" clipRule="evenodd" /></svg>{t('presentation.components.transactions.TransactionTable.export_csv')}</button>
                    <button onClick={exportJSON} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7Z" clipRule="evenodd" /></svg>{t('presentation.components.transactions.TransactionTable.export_json')}</button>
                    <button onClick={exportTXT} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7Z" clipRule="evenodd" /></svg>{t('presentation.components.transactions.TransactionTable.export_txt')}</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('datetime')}><div className="flex items-center">{t('presentation.components.transactions.TransactionTable.date_time')}{renderSortIcon('datetime')}</div></th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('categoryId')}><div className="flex items-center">{t('presentation.components.transactions.TransactionTable.type')}{renderSortIcon('categoryId')}</div></th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('recipient')}><div className="flex items-center">{t('presentation.components.transactions.TransactionTable.recipient')}{renderSortIcon('recipient')}</div></th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('amount')}><div className="flex items-center">{t('presentation.components.transactions.TransactionTable.amount')}{renderSortIcon('amount')}</div></th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('fees')}><div className="flex items-center">{t('presentation.components.transactions.TransactionTable.fees')}{renderSortIcon('fees')}</div></th>
                <th scope="col" className="px-4 py-3 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('balance')}><div className="flex items-center">{t('presentation.components.transactions.TransactionTable.balance')}{renderSortIcon('balance')}</div></th>
                <th scope="col" className="px-4 py-3"><span className="sr-only">{t('presentation.components.transactions.TransactionTable.actions')}</span></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => {
                const category = categoryMap.get(transaction.categoryId);
                return (
                  <tr key={transaction.id} className="bg-white border-b hover:bg-gray-50 cursor-pointer">
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium text-gray-900">{transaction.date}</div>
                        <div className="text-sm text-gray-500">{transaction.time}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {category ? (
                        <span style={{ backgroundColor: category.color, color: 'white' }} className={`px-2 py-1 rounded-full text-xs font-medium`}>
                          {category.name}
                        </span>
                      ) : (
                        <span>N/A</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium text-gray-900">{transaction.recipient}</div>
                        <div className="text-sm text-gray-500">{transaction.phone}</div>
                      </div>
                    </td>
                    <td className={`px-4 py-3 font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-4 py-3 text-orange-600 font-medium">{formatCurrency(transaction.fees)}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{formatCurrency(transaction.balance)}</td>
                    <td className="px-4 py-3 flex items-center justify-end">
                      <button onClick={() => onEdit(transaction)} className="text-blue-600 hover:text-blue-800 mr-2 p-1" title={t('presentation.components.transactions.TransactionTable.edit')}><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(transaction.id)} className="text-red-600 hover:text-red-800 p-1" title={t('presentation.components.transactions.TransactionTable.delete')}><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
        totalItems={totalCount}
        backgroundColor={'white'}
      />
      <ConfirmationModal isOpen={isOpen} onClose={closeModal} onConfirm={confirmDelete} title={t('components.transactions.ConfirmationModal.delete_transaction')} message={t('components.transactions.ConfirmationModal.delete_confirmation')} />
    </div>
  );
};