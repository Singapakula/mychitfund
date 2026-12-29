import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GroupsTab from '../screens/agent/GroupsTab';
import MembersScreen from '../screens/agent/MembersScreen';
import MemberDetailScreen from '../screens/agent/MemberDetailScreen';

export type GroupsStackParamList = {
  GroupsList: undefined;
  Members: { chitName: string };
  MemberDetail: { name: string; initials: string };
};

const Stack = createNativeStackNavigator<GroupsStackParamList>();

export default function GroupsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="GroupsList" component={GroupsTab} />
      <Stack.Screen name="Members" component={MembersScreen} />
      <Stack.Screen name="MemberDetail" component={MemberDetailScreen} />
    </Stack.Navigator>
  );
}
