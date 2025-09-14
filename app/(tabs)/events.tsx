import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import FutureEvents from '../../components/FutureEvents';
import PastEvents from '../../components/PastEvents';

const Tab = createMaterialTopTabNavigator();

export default function EventsScreen() {
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#0f172a' }}>
      <Tab.Navigator
        pagerStyle={{ flex: 1 }}
        screenOptions={{
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: 'gray',
          tabBarLabelStyle: { fontWeight: 'bold' },
          tabBarStyle: { backgroundColor: '#1e2937' },
          tabBarIndicatorStyle: { backgroundColor: 'white' },
          tabBarItemStyle: { flex: 1 },
        }}
      >
        <Tab.Screen name="future" component={FutureEvents} options={{ title: 'Future' }} />
        <Tab.Screen name="past" component={PastEvents} options={{ title: 'Past' }} />
      </Tab.Navigator>
    </SafeAreaView>
  );
}