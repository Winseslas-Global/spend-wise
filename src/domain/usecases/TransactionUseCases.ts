import { Transaction, TransactionStats, DateRange, ChartData, TypeData } from '../entities/Transaction';

export class TransactionUseCases {
  filterTransactionsByDateRange(
    transactions: Transaction[], 
    dateRange: DateRange
  ): Transaction[] {
    if (dateRange.period === 'all') return transactions;
    
    const now = new Date();
    let startDate = new Date();
    let endDate = new Date();
    
    switch (dateRange.period) {
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'custom':
        if (dateRange.startDate) startDate = new Date(dateRange.startDate);
        if (dateRange.endDate) endDate = new Date(dateRange.endDate);
        break;
      default:
        return transactions;
    }
    
    return transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      return transactionDate >= startDate && transactionDate <= endDate;
    });
  }

  calculateStats(transactions: Transaction[]): TransactionStats {
    const totalIncome = transactions
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = Math.abs(
      transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + t.amount, 0)
    );
    
    const currentBalance = transactions.length > 0 ? transactions[0].balance : 0;
    const totalFees = transactions.reduce((sum, t) => sum + t.fees, 0);

    return {
      totalIncome,
      totalExpenses,
      currentBalance,
      totalFees
    };
  }

  generateChartData(transactions: Transaction[]): ChartData[] {
    const dailyData = transactions.reduce((acc, transaction) => {
      const date = transaction.date;
      if (!acc[date]) {
        acc[date] = { date, income: 0, expenses: 0 };
      }
      if (transaction.amount > 0) {
        acc[date].income += transaction.amount;
      } else {
        acc[date].expenses += Math.abs(transaction.amount);
      }
      return acc;
    }, {} as Record<string, ChartData>);

    return Object.values(dailyData).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  generateTypeData(transactions: Transaction[]): TypeData[] {
    const typeData = transactions.reduce((acc, transaction) => {
      const type = transaction.type;
      if (!acc[type]) {
        acc[type] = { name: type, value: 0, count: 0 };
      }
      acc[type].value += Math.abs(transaction.amount);
      acc[type].count += 1;
      return acc;
    }, {} as Record<string, TypeData>);

    return Object.values(typeData);
  }

  calculateNewBalance(
    transactions: Transaction[], 
    newAmount: number
  ): number {
    return transactions.length > 0 
      ? transactions[0].balance + newAmount 
      : newAmount;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount) + ' FCFA';
  }
}