import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { View, Platform, StyleSheet } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/explore/ExploreScreen';
import TrackScreen from '../screens/track/TrackScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import { House, Compass, LayoutDashboard, MessageSquare } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          borderTopWidth: 1,
          borderTopColor: 'rgba(0,0,0,0.05)',
          height: 85, 
          backgroundColor: Platform.OS === 'android' ? 'rgba(255,255,255,0.9)' : 'transparent',
        },
        tabBarBackground: () => (
          Platform.OS === 'ios' ? (
            <BlurView tint="light" intensity={80} style={StyleSheet.absoluteFill} />
          ) : undefined
        ),
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
          marginBottom: 20 // Adjusted for height 85
        },
        tabBarIconStyle: {
            marginTop: 10
        },
        tabBarActiveTintColor: '#18181b', // zinc-900
        tabBarInactiveTintColor: '#a1a1aa', // zinc-400
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ color }) => <House size={22} color={color} strokeWidth={1.5} />,
        }} 
      />
      <Tab.Screen 
        name="Explore" 
        component={ExploreScreen} 
        options={{
          tabBarIcon: ({ color }) => <Compass size={22} color={color} strokeWidth={1.5} />,
        }} 
      />
      <Tab.Screen 
        name="Track" 
        component={TrackScreen} 
        options={{
          tabBarIcon: ({ color }) => (
             <View>
                <LayoutDashboard size={22} color={color} strokeWidth={1.5} />
                <View style={{position: 'absolute', top: -2, right: -2, width: 8, height: 8, backgroundColor: '#6366f1', borderRadius: 4, borderWidth: 1, borderColor: 'white'}} />
             </View>
          ),
        }} 
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatScreen} 
        options={{
          tabBarIcon: ({ color }) => <MessageSquare size={22} color={color} strokeWidth={1.5} />,
        }} 
      />
    </Tab.Navigator>
  );
}
