import { Transaction } from '../../domain/entities/Transaction';
import { TransactionRepository } from '../../domain/repositories/TransactionRepository';

export class InMemoryTransactionRepository implements TransactionRepository {
  private transactions: Transaction[] = [];

  async getAll(): Promise<Transaction[]> {
    return [...this.transactions];
  }

  async getById(id: string): Promise<Transaction | null> {
    return this.transactions.find(t => t.id === id) || null;
  }

  async create(transactionData: Omit<Transaction, 'id'>): Promise<Transaction> {
    const transaction: Transaction = {
      id: Date.now().toString(),
      ...transactionData
    };
    
    this.transactions.unshift(transaction);
    return transaction;
  }

  async update(id: string, transactionData: Partial<Transaction>): Promise<Transaction> {
    const index = this.transactions.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error('Transaction not found');
    }

    this.transactions[index] = { ...this.transactions[index], ...transactionData };
    return this.transactions[index];
  }

  async delete(id: string): Promise<void> {
    this.transactions = this.transactions.filter(t => t.id !== id);
  }
}