import { Transaction } from '../../domain/entities/Transaction';
import { TransactionRepository } from '../../domain/repositories/TransactionRepository';
import { apiClient } from '../api/apiClient';

export class ApiTransactionRepository implements TransactionRepository {
  async getAll(userId?: number): Promise<Transaction[]> {
    return apiClient.getAllTransactions(undefined, userId);
  }

  async getById(id: string): Promise<Transaction | null> {
    try {
      return await apiClient.getTransaction(id);
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (_error) {
      // Assuming a 404 or other error means not found
      return null;
    }
  }

  async create(transaction: Omit<Transaction, 'id'>): Promise<Transaction> {
    return apiClient.createTransaction(transaction);
  }

  async update(id: string, transaction: Partial<Transaction>): Promise<Transaction> {
    return apiClient.updateTransaction(id, transaction);
  }

  async delete(id: string): Promise<void> {
    await apiClient.deleteTransaction(id);
  }
}
