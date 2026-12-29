import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import LanguageScreen from '../screens/LanguageScreen';
import PhoneOTPScreen from '../screens/PhoneOTPScreen';
import RoleScreen from '../screens/RoleScreen';
import PINScreen from '../screens/PINScreen';
import MainTabs from './MainTabs';
import AgentTabs from './AgentTabs';
import UserDetailsScreen from '../screens/UserDetailsScreen';

export type RootStackParamList = {
  Splash: undefined;
  Language: undefined;
  PhoneOTP: undefined;
  UserDetails: undefined;
  Role: undefined;
  PIN: { role: 'member' | 'agent' | 'both' };
  Main: undefined;
  AgentMain: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="PhoneOTP" component={PhoneOTPScreen} />
        <Stack.Screen name="Role" component={RoleScreen} />
        <Stack.Screen name="UserDetails" component={UserDetailsScreen} />
        <Stack.Screen name="PIN" component={PINScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="AgentMain" component={AgentTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
