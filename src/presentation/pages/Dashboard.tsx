import React, { useState } from 'react';
import { Transaction } from '../../domain/entities/Transaction';
import { useTransactionContext } from '../components/common/TransactionContext';
import { useModal } from '../../application/hooks/useModal';
import { useViewMode } from '../../application/hooks/useViewMode';
import { useDateFilter } from '../../application/hooks/useDateFilter';
import { Header } from '../components/layout/Header';
import { StatsGrid } from '../components/dashboard/StatsGrid';
import { DateFilter } from '../components/filters/DateFilter';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { TransactionModal } from '../components/transactions/TransactionModal';
import { TransactionCharts } from '../components/charts/TransactionCharts';
import { Card } from '../components/common/Card';

export const Dashboard: React.FC = () => {
  const {
    transactions,
    loading,
    error,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    getFilteredTransactions,
    getStats,
    getChartData,
    getTypeData,
    formatCurrency,
    calculateNewBalance
  } = useTransactionContext();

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

  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const filteredTransactions = getFilteredTransactions(dateRange);
  const stats = getStats(filteredTransactions);
  const chartData = getChartData(filteredTransactions);
  const typeData = getTypeData(filteredTransactions);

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
          <p className="text-red-600 font-medium mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="text-blue-600 hover:text-blue-800"
          >
            Recharger la page
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <Card>
          <Header
            onNewTransaction={handleNewTransaction}
            viewMode={viewMode}
            onSwitchToList={switchToList}
            onSwitchToCharts={switchToCharts}
          />

          <StatsGrid stats={stats} formatCurrency={formatCurrency} />

          <DateFilter
            dateRange={dateRange}
            tempDateRange={tempDateRange}
            onTempDateRangeChange={setTempDateRange}
            onPeriodChange={handlePeriodChange}
            onApplyFilter={applyFilter}
            onResetFilter={resetFilter}
            filteredCount={filteredTransactions.length}
            totalCount={transactions.length}
          />
        </Card>

        {viewMode === 'list' ? (
          <TransactionTable
            transactions={filteredTransactions}
            onEdit={handleEditTransaction}
            onDelete={deleteTransaction}
            formatCurrency={formatCurrency}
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