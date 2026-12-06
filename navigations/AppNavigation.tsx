import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { Platform } from 'react-native';
import TripDetails from '../screens/TripDetails';
import TripHistory from '../screens/TripHistory';

const Tab = createBottomTabNavigator();

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#0f172a',
          tabBarInactiveTintColor: '#94a3b8',
          tabBarIcon: () => null,
          tabBarIconStyle: { display: 'none' },
          tabBarLabelPosition: 'beside-icon',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            borderTopWidth: 1,
            borderTopColor: '#e2e8f0',
            height: Platform.OS === 'ios' ? 76 : 56,
            paddingBottom: Platform.OS === 'ios' ? 16 : 0,
          },
          tabBarItemStyle: {
            justifyContent: 'center',
            alignItems: 'center',
          },
          tabBarLabelStyle: {
            fontSize: 15,
            fontWeight: '600',
            textAlign: 'center',
            margin: 0,
          },
        }}
      >
        <Tab.Screen name="Cost Calculator" component={TripDetails} />
        <Tab.Screen name="Trip History" component={TripHistory} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigation;