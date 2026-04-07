import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTransactions } from '../context/TransactionContext';

const { width } = Dimensions.get('window');

export default function InsightsScreen() {
  const { transactions } = useTransactions();
  const [period, setPeriod] = useState('month'); // week, month, year

  // Calculate date ranges
  const getDateRange = () => {
    const now = new Date();
    let startDate;
    
    if (period === 'week') {
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (period === 'month') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else {
      startDate = new Date(now.getFullYear(), 0, 1);
    }
    
    return { startDate, endDate: now };
  };

  const { startDate, endDate } = getDateRange();

  // Filter transactions by period
  const periodTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date >= startDate && date <= endDate;
  });

  // Calculate totals
  const totalIncome = periodTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = periodTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netSavings = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

  // Category breakdown
  const getCategoryStats = () => {
    const stats = {};
    periodTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        if (!stats[t.category]) {
          stats[t.category] = {
            total: 0,
            count: 0,
            transactions: []
          };
        }
        stats[t.category].total += t.amount;
        stats[t.category].count += 1;
        stats[t.category].transactions.push(t);
      });

    return Object.entries(stats)
      .map(([category, data]) => ({
        category,
        ...data,
        percentage: (data.total / totalExpenses) * 100
      }))
      .sort((a, b) => b.total - a.total);
  };

  const categoryStats = getCategoryStats();
  const topCategory = categoryStats[0];

  // Daily average
  const daysDiff = Math.max(1, Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)));
  const dailyAverage = totalExpenses / daysDiff;

  // Transaction frequency
  const avgTransactionAmount = periodTransactions.length > 0 
    ? totalExpenses / periodTransactions.filter(t => t.type === 'expense').length 
    : 0;

  // Compare with previous period
  const getPreviousDateRange = () => {
    if (period === 'week') {
      return {
        startDate: new Date(startDate.getTime() - 7 * 24 * 60 * 60 * 1000),
        endDate: startDate
      };
    } else if (period === 'month') {
      return {
        startDate: new Date(startDate.getFullYear(), startDate.getMonth() - 1, 1),
        endDate: startDate
      };
    } else {
      return {
        startDate: new Date(startDate.getFullYear() - 1, 0, 1),
        endDate: startDate
      };
    }
  };

  const prevRange = getPreviousDateRange();
  const prevTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date >= prevRange.startDate && date < prevRange.endDate;
  });

  const prevExpenses = prevTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseChange = prevExpenses > 0 
    ? ((totalExpenses - prevExpenses) / prevExpenses) * 100 
    : 0;

  const renderPeriodButton = (value, label) => (
    <TouchableOpacity
      style={[styles.periodButton, period === value && styles.periodButtonActive]}
      onPress={() => setPeriod(value)}
    >
      <Text style={[
        styles.periodButtonText,
        period === value && styles.periodButtonTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Period Selector */}
      <View style={styles.periodContainer}>
        {renderPeriodButton('week', 'Week')}
        {renderPeriodButton('month', 'Month')}
        {renderPeriodButton('year', 'Year')}
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryGrid}>
        <View style={[styles.summaryCard, { backgroundColor: '#EEF2FF' }]}>
          <Ionicons name="arrow-down-circle" size={24} color="#4F46E5" />
          <Text style={styles.summaryLabel}>Total Income</Text>
          <Text style={[styles.summaryValue, { color: '#4F46E5' }]}>
            ₹{totalIncome.toLocaleString('en-IN')}
          </Text>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: '#FEE2E2' }]}>
          <Ionicons name="arrow-up-circle" size={24} color="#EF4444" />
          <Text style={styles.summaryLabel}>Total Expenses</Text>
          <Text style={[styles.summaryValue, { color: '#EF4444' }]}>
            ₹{totalExpenses.toLocaleString('en-IN')}
          </Text>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: '#D1FAE5' }]}>
          <Ionicons name="trending-up" size={24} color="#10B981" />
          <Text style={styles.summaryLabel}>Net Savings</Text>
          <Text style={[
            styles.summaryValue, 
            { color: netSavings >= 0 ? '#10B981' : '#EF4444' }
          ]}>
            ₹{netSavings.toLocaleString('en-IN')}
          </Text>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: '#FEF3C7' }]}>
          <Ionicons name="pie-chart" size={24} color="#F59E0B" />
          <Text style={styles.summaryLabel}>Savings Rate</Text>
          <Text style={[styles.summaryValue, { color: '#F59E0B' }]}>
            {savingsRate.toFixed(1)}%
          </Text>
        </View>
      </View>

      {/* Spending Comparison */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Spending Trend</Text>
          <Ionicons name="trending-up-outline" size={20} color="#4F46E5" />
        </View>
        <View style={styles.comparisonContainer}>
          <View style={styles.comparisonItem}>
            <Text style={styles.comparisonLabel}>This {period}</Text>
            <Text style={styles.comparisonValue}>
              ₹{totalExpenses.toLocaleString('en-IN')}
            </Text>
          </View>
          <View style={styles.comparisonArrow}>
            <Ionicons 
              name={expenseChange > 0 ? 'arrow-up' : expenseChange < 0 ? 'arrow-down' : 'remove'} 
              size={24} 
              color={expenseChange > 0 ? '#EF4444' : expenseChange < 0 ? '#10B981' : '#9CA3AF'} 
            />
            <Text style={[
              styles.changeText,
              { color: expenseChange > 0 ? '#EF4444' : expenseChange < 0 ? '#10B981' : '#9CA3AF' }
            ]}>
              {Math.abs(expenseChange).toFixed(1)}%
            </Text>
          </View>
          <View style={styles.comparisonItem}>
            <Text style={styles.comparisonLabel}>Previous {period}</Text>
            <Text style={styles.comparisonValue}>
              ₹{prevExpenses.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>
      </View>

      {/* Category Breakdown */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Spending by Category</Text>
          <Ionicons name="apps-outline" size={20} color="#4F46E5" />
        </View>
        {categoryStats.length > 0 ? (
          <>
            {categoryStats.map((stat, index) => (
              <View key={stat.category} style={styles.categoryRow}>
                <View style={styles.categoryLeft}>
                  <View style={[
                    styles.categoryIndicator,
                    { backgroundColor: getCategoryColor(index) }
                  ]} />
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{stat.category}</Text>
                    <Text style={styles.categoryCount}>
                      {stat.count} transaction{stat.count !== 1 ? 's' : ''}
                    </Text>
                  </View>
                </View>
                <View style={styles.categoryRight}>
                  <Text style={styles.categoryAmount}>
                    ₹{stat.total.toLocaleString('en-IN')}
                  </Text>
                  <Text style={styles.categoryPercentage}>
                    {stat.percentage.toFixed(1)}%
                  </Text>
                </View>
              </View>
            ))}
          </>
        ) : (
          <Text style={styles.emptyText}>No expense data for this period</Text>
        )}
      </View>

      {/* Quick Stats */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Quick Stats</Text>
          <Ionicons name="stats-chart-outline" size={20} color="#4F46E5" />
        </View>
        
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Ionicons name="calendar-outline" size={20} color="#6B7280" />
            <View style={styles.statTextContainer}>
              <Text style={styles.statLabel}>Daily Average</Text>
              <Text style={styles.statValue}>
                ₹{dailyAverage.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </Text>
            </View>
          </View>

          <View style={styles.statItem}>
            <Ionicons name="receipt-outline" size={20} color="#6B7280" />
            <View style={styles.statTextContainer}>
              <Text style={styles.statLabel}>Avg. Transaction</Text>
              <Text style={styles.statValue}>
                ₹{avgTransactionAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </Text>
            </View>
          </View>
        </View>

        {topCategory && (
          <View style={styles.highlightBox}>
            <Ionicons name="alert-circle-outline" size={20} color="#F59E0B" />
            <Text style={styles.highlightText}>
              Your highest spending is in <Text style={styles.highlightBold}>{topCategory.category}</Text> (₹{topCategory.total.toLocaleString('en-IN')})
            </Text>
          </View>
        )}
      </View>

      {/* Transaction Frequency */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Activity Overview</Text>
          <Ionicons name="pulse-outline" size={20} color="#4F46E5" />
        </View>
        <View style={styles.activityGrid}>
          <View style={styles.activityCard}>
            <Text style={styles.activityValue}>{periodTransactions.length}</Text>
            <Text style={styles.activityLabel}>Total Transactions</Text>
          </View>
          <View style={styles.activityCard}>
            <Text style={styles.activityValue}>
              {periodTransactions.filter(t => t.type === 'income').length}
            </Text>
            <Text style={styles.activityLabel}>Income Entries</Text>
          </View>
          <View style={styles.activityCard}>
            <Text style={styles.activityValue}>
              {periodTransactions.filter(t => t.type === 'expense').length}
            </Text>
            <Text style={styles.activityLabel}>Expense Entries</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const getCategoryColor = (index) => {
  const colors = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];
  return colors[index % colors.length];
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  periodContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  periodButtonActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  periodButtonTextActive: {
    color: '#FFFFFF',
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    paddingTop: 0,
    gap: 12,
  },
  summaryCard: {
    width: (width - 44) / 2,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  comparisonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  comparisonItem: {
    flex: 1,
    alignItems: 'center',
  },
  comparisonLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  comparisonValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  comparisonArrow: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  categoryCount: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  categoryRight: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  categoryPercentage: {
    fontSize: 12,
    color: '#6B7280',
  },
  statRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    gap: 12,
  },
  statTextContainer: {
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  highlightBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 8,
    gap: 12,
  },
  highlightText: {
    flex: 1,
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
  },
  highlightBold: {
    fontWeight: '700',
  },
  activityGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  activityCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
  },
  activityValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4F46E5',
    marginBottom: 4,
  },
  activityLabel: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 14,
    paddingVertical: 20,
  },
});
