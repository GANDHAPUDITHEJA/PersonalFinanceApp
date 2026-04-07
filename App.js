import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './src/screens/HomeScreen';
import TransactionsScreen from './src/screens/TransactionsScreen';
import GoalsScreen from './src/screens/GoalsScreen';
import InsightsScreen from './src/screens/InsightsScreen';
import { TransactionProvider } from './src/context/TransactionContext';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <TransactionProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Home') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Transactions') {
                iconName = focused ? 'list' : 'list-outline';
              } else if (route.name === 'Goals') {
                iconName = focused ? 'trophy' : 'trophy-outline';
              } else if (route.name === 'Insights') {
                iconName = focused ? 'stats-chart' : 'stats-chart-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#4F46E5',
            tabBarInactiveTintColor: '#9CA3AF',
            headerStyle: {
              backgroundColor: '#4F46E5',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          })}
        >
          <Tab.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'Dashboard' }}
          />
          <Tab.Screen 
            name="Transactions" 
            component={TransactionsScreen}
            options={{ title: 'Transactions' }}
          />
          <Tab.Screen 
            name="Goals" 
            component={GoalsScreen}
            options={{ title: 'Savings Goals' }}
          />
          <Tab.Screen 
            name="Insights" 
            component={InsightsScreen}
            options={{ title: 'Insights' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </TransactionProvider>
  );
}
