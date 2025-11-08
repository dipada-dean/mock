import { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';

export type UserType = 'shipper' | 'carrier';

export const [UserTypeProvider, useUserType] = createContextHook(() => {
  const [userType, setUserType] = useState<UserType>('shipper');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserType();
  }, []);

  const loadUserType = async () => {
    try {
      const stored = await AsyncStorage.getItem('userType');
      if (stored && (stored === 'shipper' || stored === 'carrier')) {
        setUserType(stored as UserType);
      }
    } catch (error) {
      console.log('Error loading user type:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const switchUserType = useCallback(async (type: UserType) => {
    try {
      await AsyncStorage.setItem('userType', type);
      setUserType(type);
    } catch (error) {
      console.log('Error saving user type:', error);
    }
  }, []);

  return useMemo(() => ({
    userType,
    switchUserType,
    isLoading,
    isShipper: userType === 'shipper',
    isCarrier: userType === 'carrier',
  }), [userType, switchUserType, isLoading]);
});