import React from 'react';
import { useAppSelector } from '../store/hooks';
import { GuestProfileScreen } from '../screens/GuestProfileScreen';
import { ProfileDrawer } from './ProfileDrawer';

export function ProfileTabWrapper() {
  const isGuest = useAppSelector((s) => s.user.isGuest);

  if (isGuest) {
    return <GuestProfileScreen />;
  }
  return <ProfileDrawer />;
}
