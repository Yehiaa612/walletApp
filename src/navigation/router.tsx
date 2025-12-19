import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';
import { screenEnum } from './screensEnum';
import LoginScreen from '../screens/LoginScreen/LoginScreen';
import HomeScreen from '../screens/HomeScreen/HomeScreen';

const Stack = createStackNavigator<RootStackParamList>();

export const Router = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={screenEnum.LOGIN_SCREEN} component={LoginScreen} />
      <Stack.Screen name={screenEnum.HOME_SCREEN} component={HomeScreen} />
    </Stack.Navigator>
  );
};
