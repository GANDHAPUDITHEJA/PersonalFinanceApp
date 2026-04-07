import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TransactionContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within TransactionProvider');
  }
  return context;
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load data from AsyncStorage on mount
  useEffect(() => {
    loadData();
  }, []);

  // Save data to AsyncStorage whenever it changes
  useEffect(() => {
    if (!loading) {
      saveData();
    }
  }, [transactions, goals]);

  const loadData = async () => {
    try {
      const [transactionsData, goalsData] = await Promise.all([
        AsyncStorage.getItem('transactions'),
        AsyncStorage.getItem('goals')
      ]);

      if (transactionsData) {
        setTransactions(JSON.parse(transactionsData));
      } else {
        // Initialize with sample data
        const sampleTransactions = [
          {
            id: '1',
            amount: 5000,
            type: 'income',
            category: 'Salary',
            date: new Date().toISOString(),
            notes: 'Monthly salary'
          },
          {
            id: '2',
            amount: 1200,
            type: 'expense',
            category: 'Rent',
            date: new Date(Date.now() - 86400000).toISOString(),
            notes: 'Monthly rent payment'
          },
          {
            id: '3',
            amount: 350,
            type: 'expense',
            category: 'Groceries',
            date: new Date(Date.now() - 172800000).toISOString(),
            notes: 'Weekly groceries'
          },
          {
            id: '4',
            amount: 80,
            type: 'expense',
            category: 'Transportation',
            date: new Date(Date.now() - 259200000).toISOString(),
            notes: 'Gas and metro'
          }
        ];
        setTransactions(sampleTransactions);
      }

      if (goalsData) {
        setGoals(JSON.parse(goalsData));
      } else {
        // Initialize with sample goal
        const sampleGoals = [
          {
            id: '1',
            title: 'Emergency Fund',
            targetAmount: 10000,
            currentAmount: 2500,
            deadline: new Date(Date.now() + 90 * 86400000).toISOString(),
            category: 'Savings'
          }
        ];
        setGoals(sampleGoals);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveData = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem('transactions', JSON.stringify(transactions)),
        AsyncStorage.setItem('goals', JSON.stringify(goals))
      ]);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      date: transaction.date || new Date().toISOString()
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id, updatedTransaction) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, ...updatedTransaction } : t
    ));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const addGoal = (goal) => {
    const newGoal = {
      ...goal,
      id: Date.now().toString(),
      currentAmount: goal.currentAmount || 0
    };
    setGoals([...goals, newGoal]);
  };

  const updateGoal = (id, updatedGoal) => {
    setGoals(goals.map(g => 
      g.id === id ? { ...g, ...updatedGoal } : g
    ));
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const getBalance = () => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return income - expenses;
  };

  const getTotalIncome = () => {
    return transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalExpenses = () => {
    return transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const value = {
    transactions,
    goals,
    loading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addGoal,
    updateGoal,
    deleteGoal,
    getBalance,
    getTotalIncome,
    getTotalExpenses
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};
