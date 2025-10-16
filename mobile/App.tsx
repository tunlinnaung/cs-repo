import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import DashboardScreen from './src/presentation/screens/DashboardScreen';
import PoliciesScreen from './src/presentation/screens/PoliciesScreen';
import PaymentsScreen from './src/presentation/screens/PaymentsScreen';
import ProfileScreen from './src/presentation/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator
          screenOptions={{
            headerShown: true,
            tabBarActiveTintColor: '#1e40af',
            tabBarInactiveTintColor: '#6b7280',
          }}
        >
          <Tab.Screen 
            name="Home" 
            component={DashboardScreen}
            options={{ title: 'Dashboard' }}
          />
          <Tab.Screen 
            name="Policies" 
            component={PoliciesScreen}
          />
          <Tab.Screen 
            name="Payments" 
            component={PaymentsScreen}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
