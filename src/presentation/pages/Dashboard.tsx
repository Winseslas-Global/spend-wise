import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Transaction, TransactionStats, Category } from '../../domain/entities/Transaction';

interface FullStats extends TransactionStats {
  transactions: Transaction[];
  categories: Category[];
}

import { useModal } from '../../application/hooks/useModal';
import { useViewMode } from '../../application/hooks/useViewMode';
import { useDateFilter } from '../../application/hooks/useDateFilter';
import { Summary } from '../components/layout/Summary';
import { StatsGrid } from '../components/dashboard/StatsGrid';
import { DateFilter } from '../components/filters/DateFilter';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { TransactionModal } from '../components/transactions/TransactionModal';
import { TransactionCharts } from '../components/charts/TransactionCharts';
import { useCategories } from '../../application/hooks/useCategories';
import { Card } from '../components/common/Card';
import { useTransactions } from '../../application/hooks/useTransactions';

// Temporary comment to force re-evaluation


export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const { categories } = useCategories();

  const { isOpen: isModalOpen, openModal, closeModal } = useModal();
  const { viewMode, switchToList, switchToCharts } = useViewMode();
  const {
    dateRange,
    tempDateRange,
    setTempDateRange,
    handlePeriodChange,
    applyFilter,
    resetFilter
  } = useDateFilter();

  const {
    transactions,
    loading,
    error,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    getStats,
    getChartData,
    getTypeData,
    formatCurrency,
    calculateNewBalance,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalCount,
    sortConfig,
    setSortConfig,
    searchTerm,
    setSearchTerm
  } = useTransactions(dateRange);

  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [stats, setStats] = useState<FullStats | null>(null); // State for stats
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [allCategories, setAllCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchStatsData = async () => {
      if (getStats) {
        const fetchedStats = await getStats(dateRange);
        setStats(fetchedStats);
        setAllTransactions(fetchedStats.transactions);
        setAllCategories(fetchedStats.categories);
      }
    };
    fetchStatsData();
  }, [getStats, dateRange]);

  const chartData = getChartData(allTransactions, allCategories);
  const typeData = getTypeData(allTransactions, allCategories);

  const handleNewTransaction = () => {
    setEditingTransaction(null);
    openModal();
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    openModal();
  };

  const handleSubmitTransaction = async (data: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      await updateTransaction(editingTransaction.id, data);
    } else {
      await createTransaction(data);
    }
    setEditingTransaction(null);
  };

  const handleCloseModal = () => {
    setEditingTransaction(null);
    closeModal();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="text-center">
          <p className="text-red-600 font-medium mb-4">{t('pages.Dashboard.loadingError')}</p>
          <button 
            onClick={() => window.location.reload()}
            className="text-blue-600 hover:text-blue-800"
          >
            {t('pages.Dashboard.reloadPage')}
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <Card>
          <Summary
            onNewTransaction={handleNewTransaction}
            viewMode={viewMode}
            onSwitchToList={switchToList}
            onSwitchToCharts={switchToCharts}
          />

          <StatsGrid stats={stats as TransactionStats} formatCurrency={formatCurrency} />

          <DateFilter
            dateRange={dateRange}
            tempDateRange={tempDateRange}
            onTempDateRangeChange={setTempDateRange}
            onPeriodChange={handlePeriodChange}
            onApplyFilter={applyFilter}
            onResetFilter={resetFilter}
            filteredCount={totalCount}
          />
        </Card>

        {viewMode === 'list' ? (
          <TransactionTable
            transactions={transactions}
            categories={categories}
            onEdit={handleEditTransaction}
            onDelete={deleteTransaction}
            formatCurrency={formatCurrency}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            itemsPerPage={itemsPerPage}
            setItemsPerPage={setItemsPerPage}
            totalCount={totalCount}
            sortConfig={sortConfig}
            setSortConfig={setSortConfig}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        ) : (
          <TransactionCharts
            chartData={chartData}
            typeData={typeData}
            formatCurrency={formatCurrency}
          />
        )}

        <TransactionModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleSubmitTransaction}
          editingTransaction={editingTransaction}
          calculateNewBalance={calculateNewBalance}
        />
      </div>
    </div>
  );
};