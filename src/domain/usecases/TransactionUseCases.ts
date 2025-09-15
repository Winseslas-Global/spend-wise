/* eslint-disable @typescript-eslint/no-unused-vars */
import { Transaction, DateRange, ChartData, TypeData, Category } from '../entities/Transaction';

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

  generateChartData(transactions: Transaction[], _allCategories: Category[]): ChartData[] {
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

  generateTypeData(transactions: Transaction[], categories: Category[]): TypeData[] {
    const categoryMap = new Map(categories.map(c => [c.id, c]));
    
    const typeData = transactions.reduce((acc, transaction) => {
      const category = categoryMap.get(transaction.categoryId);
      const name = category ? category.name : 'Uncategorized';

      if (!acc[name]) {
        acc[name] = { name: name, value: 0, count: 0 };
      }
      // Only sum expenses for the type chart
      if (transaction.amount < 0) {
        acc[name].value += Math.abs(transaction.amount);
      }
      acc[name].count += 1;
      return acc;
    }, {} as Record<string, TypeData>);

    return Object.values(typeData).filter(d => d.value > 0); // Only return types with expenses
  }

  calculateNewBalance(
    transactions: Transaction[], 
    newAmount: number
  ): number {
    if (!transactions) {
      return newAmount;
    }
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