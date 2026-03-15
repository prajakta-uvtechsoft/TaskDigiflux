import React from 'react';
import { Alert } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { HomeScreen } from '../screens/HomeScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { ProfileTabWrapper } from './ProfileTabWrapper';
import type { MainTabParamList } from './types';
import type { AuthStackParamList } from './types';
import { useTheme } from '../theme/ThemeContext';
import { useAppSelector } from '../store/hooks';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<AuthStackParamList>();

function TabNavigator() {
  const { colors } = useTheme();
  const isGuest = useAppSelector((s) => s.user.isGuest);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontWeight: '600', fontSize: 12 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => <Icon name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({ color, size }) => <Icon name="grid" size={size} color={color} />,
        }}
        listeners={{
          tabPress: (e) => {
            if (isGuest) {
              e.preventDefault();
              Alert.alert('Access Denied', 'Please login to access the dashboard.');
            }
          },
        }}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileTabWrapper}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => <Icon name="person" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

export function MainTabs() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
      }}
    >
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ presentation: 'card', headerShown: false }}
      />
    </Stack.Navigator>
  );
}
