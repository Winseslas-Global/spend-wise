import { createContext, useContext, ReactNode } from 'react';
import { useTransactions } from '../../../application/hooks/useTransactions';

type TransactionContextType = ReturnType<typeof useTransactions>;

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const transactions = useTransactions();
  return (
    <TransactionContext.Provider value={transactions}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactionContext = () => {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactionContext must be used within a TransactionProvider');
  }
  return context;
};
