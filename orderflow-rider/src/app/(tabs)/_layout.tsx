import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

export default function RiderTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF5B29',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E7EB',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Jobs',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 16 }}>📦</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="route"
        options={{
          title: 'Route',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 16 }}>🗺️</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="cod"
        options={{
          title: 'COD',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 16 }}>💵</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Me',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 16 }}>👤</Text>
          ),
        }}
      />
    </Tabs>
  );
}
