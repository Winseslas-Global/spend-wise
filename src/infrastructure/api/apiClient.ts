import { Transaction } from '../../domain/entities/Transaction';

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

const API_BASE_URL = '/api';

export const apiClient = {
  // Transactions
  getTransactions: async (): Promise<Transaction[]> => {
    const response = await fetch(`${API_BASE_URL}/transactions`);
    return response.json();
  },

  getTransaction: async (id: string): Promise<Transaction> => {
    const response = await fetch(`${API_BASE_URL}/transactions/${id}`);
    return response.json();
  },

  createTransaction: async (transaction: Omit<Transaction, 'id'>): Promise<Transaction> => {
    const response = await fetch(`${API_BASE_URL}/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transaction),
    });
    return response.json();
  },

  updateTransaction: async (id: string, transaction: Partial<Transaction>): Promise<Transaction> => {
    const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transaction),
    });
    return response.json();
  },

  deleteTransaction: async (id: string): Promise<object> => {
    const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  // Categories
  getCategories: async (): Promise<Category[]> => {
    const response = await fetch(`${API_BASE_URL}/categories`);
    return response.json();
  },

  createCategory: async (category: Omit<Category, 'id'>): Promise<Category> => {
    const response = await fetch(`${API_BASE_URL}/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(category),
    });
    return response.json();
  },

  // User
  getUser: async (): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/1`); // Pour une démo, on utilise toujours l'utilisateur 1
    return response.json();
  },

  updateUser: async (userData: Partial<User>): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/1`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  // Statistiques
  getStats: async () => {
    const [transactions, categories] = await Promise.all([
      apiClient.getTransactions(),
      apiClient.getCategories(),
    ]);
    
    // Calculer les statistiques
    const totalIncome = transactions
      .filter((t: Transaction) => t.amount > 0)
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0);
      
    const totalExpenses = Math.abs(
      transactions
        .filter((t: Transaction) => t.amount < 0)
        .reduce((sum: number, t: Transaction) => sum + t.amount, 0)
    );

    const currentBalance = transactions.length > 0 
      ? transactions[0].balance 
      : 0;

    const expensesByCategory = categories.map((category: Category) => ({
      ...category,
      amount: Math.abs(
        transactions
          .filter((t: Transaction) => 
            t.amount < 0 && t.categoryId === category.id
          )
          .reduce((sum: number, t: Transaction) => sum + t.amount, 0)
      ),
    }));

    return {
      totalIncome,
      totalExpenses,
      currentBalance,
      expensesByCategory,
      transactionCount: transactions.length,
    };
  },
};

export default apiClient;
