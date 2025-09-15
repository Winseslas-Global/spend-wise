export interface Transaction {
  id: string;
  datetime: string;
  date: string;
  time: string;
  recipient: string;
  phone: string;
  amount: number;
  fees: number;
  balance: number;
  reference: string;
  categoryId: number;
  userId: number;
}

export interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
  color: string;
}

export interface TransactionStats {
  totalIncome: number;
  totalExpenses: number;
  currentBalance: number;
  totalFees: number;
  expensesByCategory: Category[];
  transactionCount: number;
}

export interface TransactionStats {
  totalIncome: number;
  totalExpenses: number;
  currentBalance: number;
  totalFees: number;
}

export interface DateRange {
  startDate: string;
  endDate: string;
  period: 'all' | 'today' | 'yesterday' | 'week' | 'month' | 'last90days' | 'custom';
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