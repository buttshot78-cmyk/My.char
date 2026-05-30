import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

import HomeScreen from '../screens/HomeScreen';
import CharacterCreationPortalScreen from '../screens/CharacterCreationPortalScreen';
import ImportFromLinkScreen from '../screens/ImportFromLinkScreen';
import CreateFromScratchScreen from '../screens/CreateFromScratchScreen';
import CreateFromPhotoScreen from '../screens/CreateFromPhotoScreen';
import ChatScreen from '../screens/ChatScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: true,
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTintColor: '#6366f1',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CharacterCreationPortal"
          component={CharacterCreationPortalScreen}
          options={{ title: 'Create Character' }}
        />
        <Stack.Screen
          name="ImportFromLink"
          component={ImportFromLinkScreen}
          options={{ title: 'Import from Link' }}
        />
        <Stack.Screen
          name="CreateFromScratch"
          component={CreateFromScratchScreen}
          options={{ title: 'Create Character' }}
        />
        <Stack.Screen
          name="CreateFromPhoto"
          component={CreateFromPhotoScreen}
          options={{ title: 'Create from Photo' }}
        />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{ title: 'Chat' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
