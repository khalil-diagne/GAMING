import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        // tabBarBackground: TabBarBackground, // supprimé car le composant n'existe pas
        tabBarStyle: Platform.select({
          ios: {
            position: 'relative',
            backgroundColor: 'black',
          },
          default: {
            backgroundColor: 'black',
          },
        }),
      }}>



      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house" color={color} />, 
        }}
      />

      <Tabs.Screen
        name="Assistance"
        options={{
          title: "Assistance d'aide",
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person" color={color} />, 
        }}
      />


      <Tabs.Screen
        name="inscription"
        options={{
          title: "Inscription",
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="signpost.and.arrowtriangle.up.circle" color={color} />, 
        }}
      />
    </Tabs>
  );
}


