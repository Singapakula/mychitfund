import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeTab from '../screens/tabs/HomeTab';
import ChitDetailScreen from '../screens/ChitDetailScreen';

export type HomeStackParamList = {
  HomeList: undefined;
  ChitDetail: { name: string; subtitle: string };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="HomeList" component={HomeTab} />
      <Stack.Screen name="ChitDetail" component={ChitDetailScreen} />
    </Stack.Navigator>
  );
}
