export interface Transaction {
  id: string;
  date: string;
  time: string;
  type: TransactionType;
  recipient: string;
  phone: string;
  amount: number;
  fees: number;
  balance: number;
  reference: string;
  categoryId?: number;
}

export type TransactionType = 
  | 'Débit' 
  | 'Crédit' 
  | 'Encaisser' 
  | 'Retrait' 
  | 'Forfait' 
  | 'Utilisateur MoMo';

export interface TransactionStats {
  totalIncome: number;
  totalExpenses: number;
  currentBalance: number;
  totalFees: number;
}

export interface DateRange {
  startDate: string;
  endDate: string;
  period: 'all' | 'week' | 'month' | 'custom';
}

export interface ChartData {
  date: string;
  income: number;
  expenses: number;
}

export interface TypeData {
  name: string;
  value: number;
  count: number;
}