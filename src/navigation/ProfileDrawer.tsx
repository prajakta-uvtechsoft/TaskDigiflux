import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { ProfileScreen } from '../screens/ProfileScreen';
import type { ProfileDrawerParamList } from './types';
import { useTheme } from '../theme/ThemeContext';
import { CustomDrawerContent } from './CustomDrawerContent';

const Drawer = createDrawerNavigator<ProfileDrawerParamList>();

export function ProfileDrawer() {
  const { colors } = useTheme();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: colors.surface,
          borderRadius: 0,
          width: 280,
        },
      }}
    >
      <Drawer.Screen
        name="Profile"
        options={{ title: 'Profile' }}
      >
        {({ navigation }) => (
          <ProfileScreen openDrawer={() => navigation.openDrawer()} />
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}
