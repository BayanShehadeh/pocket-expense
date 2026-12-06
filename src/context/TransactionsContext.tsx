import { randomUUID } from 'expo-crypto';
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { loadTransactions, saveTransactions } from '../services/storage/transactionStorage';
import type { Transaction, TransactionInput } from '../types/transaction';

// The context only stores and persists transactions.
// Totals, sorting and filtering live in utils/transactions.ts (see hooks/).

interface State {
  transactions: Transaction[];
  /** True once the saved data has been loaded from storage. */
  isHydrated: boolean;
  /** Incremented on every user change. 0 means nothing to persist yet. */
  revision: number;
}

type Action =
  | { type: 'HYDRATE'; transactions: Transaction[] }
  | { type: 'ADD'; transaction: Transaction }
  | { type: 'UPDATE'; id: string; input: TransactionInput; updatedAt: string }
  | { type: 'DELETE'; id: string };

const initialState: State = { transactions: [], isHydrated: false, revision: 0 };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, transactions: action.transactions, isHydrated: true };
    case 'ADD':
      return {
        ...state,
        transactions: [...state.transactions, action.transaction],
        revision: state.revision + 1,
      };
    case 'UPDATE':
      return {
        ...state,
        transactions: state.transactions.map((transaction) =>
          transaction.id === action.id
            ? {
                // Rebuild from input so a removed description is really removed.
                id: transaction.id,
                createdAt: transaction.createdAt,
                ...action.input,
                updatedAt: action.updatedAt,
              }
            : transaction,
        ),
        revision: state.revision + 1,
      };
    case 'DELETE':
      return {
        ...state,
        transactions: state.transactions.filter((transaction) => transaction.id !== action.id),
        revision: state.revision + 1,
      };
  }
}

export interface TransactionsContextValue {
  transactions: Transaction[];
  isHydrated: boolean;
  addTransaction: (input: TransactionInput) => Transaction;
  updateTransaction: (id: string, input: TransactionInput) => void;
  deleteTransaction: (id: string) => void;
  getById: (id: string) => Transaction | undefined;
}

export const TransactionsContext = createContext<TransactionsContextValue | null>(null);

export function TransactionsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load saved transactions once on startup.
  useEffect(() => {
    let isActive = true;
    loadTransactions()
      .catch((error: unknown) => {
        // Corrupt or unreadable data: start with an empty list.
        console.error('Failed to load transactions', error);
        return [];
      })
      .then((transactions) => {
        if (isActive) {
          dispatch({ type: 'HYDRATE', transactions });
        }
      });
    return () => {
      isActive = false;
    };
  }, []);

  // Persist after every user change (not after hydration itself).
  useEffect(() => {
    if (!state.isHydrated || state.revision === 0) {
      return;
    }
    saveTransactions(state.transactions).catch((error: unknown) => {
      console.error('Failed to save transactions', error);
    });
  }, [state.isHydrated, state.revision, state.transactions]);

  const addTransaction = useCallback((input: TransactionInput): Transaction => {
    const now = new Date().toISOString();
    const transaction: Transaction = { id: randomUUID(), ...input, createdAt: now, updatedAt: now };
    dispatch({ type: 'ADD', transaction });
    return transaction;
  }, []);

  const updateTransaction = useCallback((id: string, input: TransactionInput) => {
    dispatch({ type: 'UPDATE', id, input, updatedAt: new Date().toISOString() });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    dispatch({ type: 'DELETE', id });
  }, []);

  const getById = useCallback(
    (id: string) => state.transactions.find((transaction) => transaction.id === id),
    [state.transactions],
  );

  const value = useMemo<TransactionsContextValue>(
    () => ({
      transactions: state.transactions,
      isHydrated: state.isHydrated,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      getById,
    }),
    [state.transactions, state.isHydrated, addTransaction, updateTransaction, deleteTransaction, getById],
  );

  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>;
}
