import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardTab from '../screens/agent/DashboardTab';
import GroupsStack from './GroupsStack';
import CollectTab from '../screens/agent/CollectTab';
import BroadcastTab from '../screens/agent/BroadcastTab';
import AgentProfileTab from '../screens/agent/AgentProfileTab';
import colors from '../theme/colors';

const Tab = createBottomTabNavigator();

const TAB_ICONS: Record<string, string> = {
  Dashboard: '⊞',
  Groups: '⚇',
  Collect: '⊙',
  Broadcast: '⊳',
  Profile: '◎',
};

function TabIcon({ name, color }: { name: string; color: string }) {
  return <Text style={{ fontSize: 20, color }}>{TAB_ICONS[name]}</Text>;
}

export default function AgentTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color }) => <TabIcon name={route.name} color={color} />,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textSub,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontSize: 11, marginTop: 2 },
      })}>
      <Tab.Screen name="Dashboard" component={DashboardTab} />
      <Tab.Screen name="Groups" component={GroupsStack} />
      <Tab.Screen name="Collect" component={CollectTab} />
      <Tab.Screen name="Broadcast" component={BroadcastTab} />
      <Tab.Screen name="Profile" component={AgentProfileTab} />
    </Tab.Navigator>
  );
}
