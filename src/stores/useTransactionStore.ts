import { create } from 'zustand';
import type { Category, Transaction } from '@/types';
import { MOCK_CATEGORIES, MOCK_TRANSACTIONS } from '@/mockData';

type TransactionInput = Omit<Transaction, 'id'>;

interface TransactionStore {
  transactions: Transaction[];
  categories: Category[];
  addTransaction: (transaction: TransactionInput) => void;
}

export const useTransactionStore = create<TransactionStore>((set, get) => ({
  transactions: MOCK_TRANSACTIONS,
  categories: MOCK_CATEGORIES,

  addTransaction: (transaction: TransactionInput) => {
    const transactions = get().transactions;
    const latestId = Math.max(...transactions.map((transactions) => transactions.id), 0);
    const newTransaction = { ...transaction, id: latestId + 1 };

    set((state) => ({
      transactions: [...state.transactions, newTransaction],
    }));
  },
}));
