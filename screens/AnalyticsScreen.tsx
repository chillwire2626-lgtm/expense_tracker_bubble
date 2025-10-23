import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import { useColorScheme } from 'react-native';
import { BarChart3, TrendingUp, DollarSign, Calendar, PieChart } from 'lucide-react-native';
import { useFirebaseTrips } from '../hooks/useFirebaseTrips';
import { colors } from '../lib/colors';
import GradientBackground from '../components/GradientBackground';
import AppHeader from '../components/AppHeader';
import Card from '../components/Card';

const { width } = Dimensions.get('window');

const AnalyticsScreen: React.FC = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { trips } = useFirebaseTrips();
  const [analytics, setAnalytics] = useState({
    totalSpent: 0,
    totalTrips: 0,
    averageTripCost: 0,
    mostExpensiveTrip: null as any,
    categoryBreakdown: {} as Record<string, number>,
  });

  useEffect(() => {
    if (trips.length > 0) {
      calculateAnalytics();
    }
  }, [trips]);

  const calculateAnalytics = () => {
    let totalSpent = 0;
    let totalTrips = trips.length;
    let mostExpensiveTrip = null;
    let maxTripCost = 0;
    const categoryBreakdown: Record<string, number> = {};

    trips.forEach((trip) => {
      const tripTotal = trip.entries.reduce((sum, entry) => sum + entry.amount, 0);
      totalSpent += tripTotal;

      if (tripTotal > maxTripCost) {
        maxTripCost = tripTotal;
        mostExpensiveTrip = trip;
      }

      trip.entries.forEach((entry) => {
        categoryBreakdown[entry.category] = (categoryBreakdown[entry.category] || 0) + entry.amount;
      });
    });

    setAnalytics({
      totalSpent,
      totalTrips,
      averageTripCost: totalTrips > 0 ? totalSpent / totalTrips : 0,
      mostExpensiveTrip,
      categoryBreakdown,
    });
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  };

  const getTopCategories = () => {
    return Object.entries(analytics.categoryBreakdown)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  };

  return (
    <View style={styles.mainContainer}>
      <AppHeader title="Expense Bubble" />
      <GradientBackground>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Analytics
          </Text>
        </View>

        {/* Overview Cards */}
        <View style={styles.overviewContainer}>
          <Card style={[styles.overviewCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
            <View style={[styles.overviewIcon, { backgroundColor: '#4CAF50' }]}>
              <DollarSign size={24} color="#FFFFFF" />
            </View>
            <Text style={[styles.overviewValue, { color: isDark ? colors.dark.text : colors.light.text }]}>
              {formatCurrency(analytics.totalSpent)}
            </Text>
            <Text style={[styles.overviewLabel, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
              Total Spent
            </Text>
          </Card>

          <Card style={[styles.overviewCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
            <View style={[styles.overviewIcon, { backgroundColor: '#FF6B6B' }]}>
              <Calendar size={24} color="#FFFFFF" />
            </View>
            <Text style={[styles.overviewValue, { color: isDark ? colors.dark.text : colors.light.text }]}>
              {analytics.totalTrips}
            </Text>
            <Text style={[styles.overviewLabel, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
              Total Trips
            </Text>
          </Card>
        </View>

        <View style={styles.overviewContainer}>
          <Card style={[styles.overviewCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
            <View style={[styles.overviewIcon, { backgroundColor: '#9C27B0' }]}>
              <TrendingUp size={24} color="#FFFFFF" />
            </View>
            <Text style={[styles.overviewValue, { color: isDark ? colors.dark.text : colors.light.text }]}>
              {formatCurrency(analytics.averageTripCost)}
            </Text>
            <Text style={[styles.overviewLabel, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
              Avg Trip Cost
            </Text>
          </Card>

          <Card style={[styles.overviewCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
            <View style={[styles.overviewIcon, { backgroundColor: '#FF9800' }]}>
              <BarChart3 size={24} color="#FFFFFF" />
            </View>
            <Text style={[styles.overviewValue, { color: isDark ? colors.dark.text : colors.light.text }]}>
              {analytics.mostExpensiveTrip ? analytics.mostExpensiveTrip.name : 'N/A'}
            </Text>
            <Text style={[styles.overviewLabel, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
              Most Expensive
            </Text>
          </Card>
        </View>

        {/* Category Breakdown */}
        <Card style={[styles.categoryCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
          <View style={styles.categoryHeader}>
            <View style={[styles.categoryIcon, { backgroundColor: '#4A90E2' }]}>
              <PieChart size={24} color="#FFFFFF" />
            </View>
            <Text style={[styles.categoryTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Category Breakdown
            </Text>
          </View>
          
          {getTopCategories().length > 0 ? (
            <View style={styles.categoryList}>
              {getTopCategories().map(([category, amount], index) => (
                <View key={category} style={styles.categoryItem}>
                  <View style={styles.categoryInfo}>
                    <View style={[styles.categoryDot, { backgroundColor: `hsl(${index * 60}, 70%, 50%)` }]} />
                    <Text style={[styles.categoryName, { color: isDark ? colors.dark.text : colors.light.text }]}>
                      {category}
                    </Text>
                  </View>
                  <Text style={[styles.categoryAmount, { color: isDark ? colors.dark.primary : colors.light.primary }]}>
                    {formatCurrency(amount)}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={[styles.emptyText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
              No expenses to analyze yet
            </Text>
          )}
        </Card>

        {/* Recent Trips */}
        <Card style={[styles.recentTripsCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
          <View style={styles.recentTripsHeader}>
            <View style={[styles.recentTripsIcon, { backgroundColor: '#4CAF50' }]}>
              <Calendar size={24} color="#FFFFFF" />
            </View>
            <Text style={[styles.recentTripsTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Recent Trips
            </Text>
          </View>
          
          {trips.length > 0 ? (
            <View style={styles.recentTripsList}>
              {trips.slice(0, 5).map((trip, index) => {
                const tripTotal = trip.entries.reduce((sum, entry) => sum + entry.amount, 0);
                return (
                  <View key={trip.id} style={styles.recentTripItem}>
                    <View style={styles.recentTripInfo}>
                      <Text style={[styles.recentTripName, { color: isDark ? colors.dark.text : colors.light.text }]}>
                        {trip.name}
                      </Text>
                      <Text style={[styles.recentTripEntries, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                        {trip.entries.length} entries
                      </Text>
                    </View>
                    <Text style={[styles.recentTripAmount, { color: isDark ? colors.dark.primary : colors.light.primary }]}>
                      {formatCurrency(tripTotal)}
                    </Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <Text style={[styles.emptyText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
              No trips to display yet
            </Text>
          )}
        </Card>
      </ScrollView>
    </GradientBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
  },
  overviewContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  overviewCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  overviewIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  overviewValue: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
    marginBottom: 4,
  },
  overviewLabel: {
    fontSize: 14,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
    textAlign: 'center',
  },
  categoryCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
  },
  categoryList: {
    gap: 12,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
  },
  recentTripsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  recentTripsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  recentTripsIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  recentTripsTitle: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
  },
  recentTripsList: {
    gap: 12,
  },
  recentTripItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recentTripInfo: {
    flex: 1,
  },
  recentTripName: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
    marginBottom: 2,
  },
  recentTripEntries: {
    fontSize: 14,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
  recentTripAmount: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
});

export default AnalyticsScreen;
