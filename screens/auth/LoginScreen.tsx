import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Apple, Chrome } from 'lucide-react-native';

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white px-6 justify-center"
    >
        <View className="items-center mb-10">
           <View className="h-12 w-12 bg-zinc-900 rounded-xl items-center justify-center mb-4">
              <Text className="text-white font-bold text-xl">U</Text>
           </View>
           <Text className="text-2xl font-semibold text-zinc-900">Welcome back</Text>
           <Text className="text-zinc-500 mt-2">Sign in to access your projects</Text>
        </View>

        <View className="gap-4 mb-6">
           <TextInput 
             placeholder="Email address" 
             className="h-14 bg-zinc-50 border border-zinc-200 rounded-xl px-4 text-zinc-900"
             placeholderTextColor="#a1a1aa"
           />
           <TextInput 
             placeholder="Password" 
             secureTextEntry
             className="h-14 bg-zinc-50 border border-zinc-200 rounded-xl px-4 text-zinc-900"
             placeholderTextColor="#a1a1aa"
           />
        </View>

        <TouchableOpacity 
          onPress={() => navigation.replace('Main')}
          className="bg-zinc-900 h-14 rounded-xl items-center justify-center shadow-lg shadow-zinc-300"
        >
           <Text className="text-white font-semibold text-lg">Sign In</Text>
        </TouchableOpacity>

        <View className="flex-row items-center my-8">
           <View className="flex-1 h-[1px] bg-zinc-200" />
           <Text className="mx-4 text-zinc-400 text-xs uppercase">Or continue with</Text>
           <View className="flex-1 h-[1px] bg-zinc-200" />
        </View>

        <View className="flex-row gap-4">
           <TouchableOpacity className="flex-1 h-14 border border-zinc-200 rounded-xl flex-row items-center justify-center gap-2">
              <Chrome size={20} color="black" />
              <Text className="font-medium text-zinc-700">Google</Text>
           </TouchableOpacity>
           <TouchableOpacity className="flex-1 h-14 border border-zinc-200 rounded-xl flex-row items-center justify-center gap-2">
              <Apple size={20} color="black" />
              <Text className="font-medium text-zinc-700">Apple</Text>
           </TouchableOpacity>
        </View>
    </KeyboardAvoidingView>
  );
}
