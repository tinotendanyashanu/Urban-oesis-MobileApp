import './global.css';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './navigation/RootNavigator';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { View, ActivityIndicator } from 'react-native';

export default function App() {
  // Load fonts if using custom Inter font, but for now we can rely on system or wait for it. 
  // NativeWind handles font family via config but we need to load it if we mapped it.
  // For simplicity and stability, we'll proceed without strictly waiting on a custom font asset unless necessary.
  
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootNavigator />
        <StatusBar style="dark" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
