import { createContext, useContext } from 'react';
import { useTransactions } from '../../../application/hooks/useTransactions';

type TransactionContextType = ReturnType<typeof useTransactions>;

export const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const useTransactionContext = () => {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactionContext must be used within a TransactionProvider');
  }
  return context;
};
