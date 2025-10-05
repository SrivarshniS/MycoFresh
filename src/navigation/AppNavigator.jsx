import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen'; 
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import BuySeedsScreen from '../screens/BuySeedScreen';
import SellMushroomsScreen from '../screens/SellMushroomsSreen';
import { View, Text } from 'react-native';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#3BA55D',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { backgroundColor: '#fff' }, // tab bar white background
        contentStyle: { backgroundColor: '#fff' }, // screens white background
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Buy Seeds') iconName = 'leaf';
          else if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Sell Product') iconName = 'cart';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Buy Seeds" component={BuySeedsScreen} />
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Sell Product" component={SellMushroomsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#fff' }, // all stack screens white
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="Main" component={BottomTabs} />
    </Stack.Navigator>
  );
}
