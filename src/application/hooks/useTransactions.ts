import { useState, useEffect, useCallback } from 'react';
import { Transaction, Category, DateRange } from '../../domain/entities/Transaction';
import { TransactionUseCases } from '../../domain/usecases/TransactionUseCases';
import { ApiTransactionRepository } from '../../infrastructure/repositories/ApiTransactionRepository';
import { apiClient } from '../../infrastructure/api/apiClient';
import { useAuth } from '../../components/auth/AuthProvider';
import { useDebounce } from './useDebounce';

const transactionRepository = new ApiTransactionRepository();
const transactionUseCases = new TransactionUseCases();

export const useTransactions = (dateRange: DateRange = { startDate: '', endDate: '', period: 'all' }) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // Server-side sorting and filtering state
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' }>({ key: 'datetime', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);



  useEffect(() => {




    const fetch = async () => {
      try {
        setLoading(true);
        const { data, total } = await apiClient.getPaginatedTransactions({
          page: currentPage,
          limit: itemsPerPage,
          sort: sortConfig.key,
          order: sortConfig.direction,
          searchTerm: debouncedSearchTerm,
          startDate: dateRange.startDate,
          endDate: dateRange.endDate,
          userId: user?.role === 'Super User' ? undefined : user?.id,
        });
        setTransactions(data);
        setTotalCount(total);
      } catch (err: unknown) {
        console.error("Failed to fetch transactions:", err);
        setError(err instanceof Error ? err.message : 'Erreur lors du chargement des transactions');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetch();
    }



  }, [currentPage, itemsPerPage, sortConfig.key, sortConfig.direction, debouncedSearchTerm, dateRange.startDate, dateRange.endDate, dateRange.period]);

  useEffect(() => {
    // Only reset page if filters actually changed and current page is not already 1
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [sortConfig.key, sortConfig.direction, debouncedSearchTerm, dateRange.startDate, dateRange.endDate, dateRange.period, user]);

  const refreshTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const { data, total } = await apiClient.getPaginatedTransactions({
        page: currentPage,
        limit: itemsPerPage,
        sort: sortConfig.key,
        order: sortConfig.direction,
        searchTerm: debouncedSearchTerm,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
        userId: user?.role === 'Super User' ? undefined : user?.id,
      });
      setTransactions(data);
      setTotalCount(total);
    } catch (err: unknown) {
      console.error("Failed to fetch transactions:", err);
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement des transactions');
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, sortConfig, debouncedSearchTerm, dateRange, user]);

  const createTransaction = async (transactionData: Omit<Transaction, 'id'>) => {
    try {
      await transactionRepository.create(transactionData);
      refreshTransactions();
    } catch (err) {
      setError('Erreur lors de la création de la transaction');
      throw err;
    }
  };

  const updateTransaction = async (id: string, transactionData: Partial<Transaction>) => {
    try {
      await transactionRepository.update(id, transactionData);
      refreshTransactions();
    } catch (err) {
      setError('Erreur lors de la mise à jour de la transaction');
      throw err;
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await transactionRepository.delete(id);
      refreshTransactions();
    } catch (err) {
      setError('Erreur lors de la suppression de la transaction');
      throw err;
    }
  };

  const getChartData = useCallback((allTransactions: Transaction[], allCategories: Category[]) => transactionUseCases.generateChartData(allTransactions, allCategories), []);
  const getTypeData = useCallback((allTransactions: Transaction[], allCategories: Category[]) => transactionUseCases.generateTypeData(allTransactions, allCategories), []);
  const formatCurrency = (amount: number) => transactionUseCases.formatCurrency(amount);
  const calculateNewBalance = (amount: number) => transactionUseCases.calculateNewBalance(transactions, amount);

  return {
    transactions,
    loading,
    error,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalCount,
    sortConfig,
    setSortConfig,
    searchTerm,
    setSearchTerm,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    getChartData,
    getTypeData,
    formatCurrency,
    calculateNewBalance,
    refreshTransactions,
    getStats: useCallback((dateRange?: DateRange) => apiClient.getStats(dateRange, user?.role === 'Super User' ? undefined : user?.id), [user]),
  };
};