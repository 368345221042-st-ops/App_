import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// แก้ไข Path: จาก '../screens/...' เป็น './screens/...'
import HomeScreen from './screens/Homescreens';
import PlayerScreen from './screens/Playerscreens';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1A1A2E' }, // ปรับสีแถบด้านบนให้เข้ากับแอป
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'รายการเพลง' }} 
        />
        <Stack.Screen 
          name="Player" 
          component={PlayerScreen} 
          options={{ title: 'กำลังเล่น' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}