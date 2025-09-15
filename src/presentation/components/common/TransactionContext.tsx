import { ReactNode } from 'react';
import { useTransactions } from '../../../application/hooks/useTransactions';
import { TransactionContext } from './useTransactionContext';

export const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const transactions = useTransactions();
  return (
    <TransactionContext.Provider value={transactions}>
      {children}
    </TransactionContext.Provider>
  );
};


