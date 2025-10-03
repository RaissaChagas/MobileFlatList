import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import FavoritosScreen from '../screens/FavoritosScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#FFD700',
          tabBarInactiveTintColor: '#a0a0a0',
          tabBarStyle: {
            backgroundColor: '#1a1a2e',
            borderTopWidth: 0,
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
          },
          headerStyle: {
            backgroundColor: '#1a1a2e',
          },
          headerTintColor: '#FFD700',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{
            title: 'Sailor Guardians',
            tabBarLabel: 'Personagens',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 24, color }}>👥</Text>
            ),
          }}
        />
        <Tab.Screen 
          name="Favoritos" 
          component={FavoritosScreen}
          options={{
            title: 'Favoritas',
            tabBarLabel: 'Favoritas',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 24, color }}>❤️</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}