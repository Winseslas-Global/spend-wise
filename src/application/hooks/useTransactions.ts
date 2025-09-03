import { useState, useEffect } from 'react';
import { Transaction, DateRange } from '../../domain/entities/Transaction';
import { TransactionUseCases } from '../../domain/usecases/TransactionUseCases';
import { ApiTransactionRepository } from '../../infrastructure/repositories/ApiTransactionRepository';

const transactionRepository = new ApiTransactionRepository();
const transactionUseCases = new TransactionUseCases();

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const data = await transactionRepository.getAll();
      setTransactions(data);
    } catch (err) {
      setError('Erreur lors du chargement des transactions');
    } finally {
      setLoading(false);
    }
  };

  const createTransaction = async (transactionData: Omit<Transaction, 'id'>) => {
    try {
      const newTransaction = await transactionRepository.create(transactionData);
      setTransactions(prev => [newTransaction, ...prev]);
      return newTransaction;
    } catch (err) {
      setError('Erreur lors de la création de la transaction');
      throw err;
    }
  };

  const updateTransaction = async (id: string, transactionData: Partial<Transaction>) => {
    try {
      const updatedTransaction = await transactionRepository.update(id, transactionData);
      setTransactions(prev => 
        prev.map(t => t.id === id ? updatedTransaction : t)
      );
      return updatedTransaction;
    } catch (err) {
      setError('Erreur lors de la mise à jour de la transaction');
      throw err;
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await transactionRepository.delete(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError('Erreur lors de la suppression de la transaction');
      throw err;
    }
  };

  const getFilteredTransactions = (dateRange: DateRange) => {
    return transactionUseCases.filterTransactionsByDateRange(transactions, dateRange);
  };

  const getStats = (filteredTransactions: Transaction[]) => {
    return transactionUseCases.calculateStats(filteredTransactions);
  };

  const getChartData = (filteredTransactions: Transaction[]) => {
    return transactionUseCases.generateChartData(filteredTransactions);
  };

  const getTypeData = (filteredTransactions: Transaction[]) => {
    return transactionUseCases.generateTypeData(filteredTransactions);
  };

  const formatCurrency = (amount: number) => {
    return transactionUseCases.formatCurrency(amount);
  };

  const calculateNewBalance = (amount: number) => {
    return transactionUseCases.calculateNewBalance(transactions, amount);
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  return {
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
    calculateNewBalance,
    refreshTransactions: loadTransactions
  };
};