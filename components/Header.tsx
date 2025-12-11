import { View, Text, TouchableOpacity } from 'react-native';
import { Bell } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export default function Header() {
  const navigation = useNavigation<any>();

  return (
    <View className="pt-12 pb-4 px-6 flex-row justify-between items-center bg-white z-20">
      <View className="flex-row items-center gap-3">
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <View className="h-8 w-8 bg-zinc-900 rounded-lg items-center justify-center">
            <Text className="text-white font-semibold tracking-tighter text-sm">U</Text>
          </View>
        </TouchableOpacity>
        <View>
          <Text className="text-sm font-medium tracking-tight text-zinc-900">Urban Oasis</Text>
          <Text className="text-xs text-zinc-500 font-normal">Interior Design</Text>
        </View>
      </View>
      <TouchableOpacity 
        onPress={() => navigation.navigate('Notifications')}
        className="relative p-2 rounded-full hover:bg-zinc-50"
      >
        <Bell size={20} color="#52525b" strokeWidth={1.5} />
        <View className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
      </TouchableOpacity>
    </View>
  );
}
