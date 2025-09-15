import { Transaction, DateRange } from '../../domain/entities/Transaction';
import { ContactInfo } from '../../domain/entities/ContactInfo';

export interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
  color: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

const API_BASE_URL = '/api';

export const apiClient = {
  // Transactions
  getPaginatedTransactions: async ({ page, limit, sort, order, searchTerm, startDate, endDate, userId }: { page: number; limit: number; sort: string; order: string; searchTerm: string, startDate?: string, endDate?: string, userId?: number }): Promise<{ data: Transaction[], total: number }> => {
    let url = `${API_BASE_URL}/transactions?_page=${page}&_limit=${limit}`;
    if (sort && order) {
      url += `&_sort=${sort}&_order=${order}`;
    }
    if (searchTerm) {
      url += `&q=${searchTerm}`;
    }
    if (startDate) {
      url += `&date_gte=${startDate}`;
    }
    if (endDate) {
      url += `&date_lte=${endDate}`;
    }
    if (userId) {
      url += `&userId=${userId}`;
    }
    const response = await fetch(url);
    const data = await response.json();
    const total = parseInt(response.headers.get('X-Total-Count') || '0', 10);
    return { data, total };
  },

  getAllTransactions: async (dateRange?: { startDate?: string, endDate?: string }, userId?: number): Promise<Transaction[]> => {
    let url = `${API_BASE_URL}/transactions`;
    const params = new URLSearchParams();
    if (dateRange && dateRange.startDate) {
      params.append('date_gte', dateRange.startDate);
    }
    if (dateRange && dateRange.endDate) {
      params.append('date_lte', dateRange.endDate);
    }
    if (userId) {
      params.append('userId', userId.toString());
    }
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    const response = await fetch(url);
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
  getStats: async (dateRange?: DateRange, userId?: number) => {
    const [transactions, categories] = await Promise.all([
      apiClient.getAllTransactions(dateRange, userId),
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

    const totalFees = transactions.reduce((sum: number, t: Transaction) => sum + (t.fees || 0), 0);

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
      totalFees,
      expensesByCategory,
      transactionCount: transactions.length,
      transactions,
      categories,
    };
  },

  // ContactInfo
  getContactInfo: async (): Promise<ContactInfo> => {
    const response = await fetch(`${API_BASE_URL}/ContactInfo/1`); // Assuming there is only one contact info with id 1
    return response.json();
  },

  updateContactInfo: async (contactInfo: Partial<ContactInfo>): Promise<ContactInfo> => {
    const response = await fetch(`${API_BASE_URL}/ContactInfo/1`, { // Assuming there is only one contact info with id 1
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactInfo),
    });
    return response.json();
  },
};

export default apiClient;
