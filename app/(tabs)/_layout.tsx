import { HapticTab } from '@/components/haptic-tab'
import { Feather } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import React from 'react'

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'grey',
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: 'lightblue'
        },
        headerStyle: {
          backgroundColor: 'lightblue'
        },
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 25,
          color: 'grey'
        }
      }}
    >
      <Tabs.Screen
        name="CurrentWeather"
        options={{
          title: 'Current',
          tabBarIcon: ({ focused }) => (
            <Feather
              name={'droplet'}
              size={25}
              color={focused ? 'tomato' : 'grey'}
            />
          )
        }}
      />
      <Tabs.Screen
        name="UpcomingWeather"
        options={{
          title: 'Upcoming',
          tabBarIcon: ({ focused }) => (
            <Feather
              name={'clock'}
              size={25}
              color={focused ? 'tomato' : 'grey'}
            />
          )
        }}
      />
      <Tabs.Screen
        name="City"
        options={{
          title: 'City',
          tabBarIcon: ({ focused }) => (
            <Feather
              name={'home'}
              size={25}
              color={focused ? 'tomato' : 'grey'}
            />
          )
        }}
      />
    </Tabs>
  )
}
