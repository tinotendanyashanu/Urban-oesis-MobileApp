import { View, Text, ImageBackground, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();

  return (
    <View className="flex-1 bg-black">
      <ImageBackground 
        source={{ uri: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }} 
        className="flex-1 justify-end"
        resizeMode="cover"
      >
        <View className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        <View className="px-8 pb-12">
           <View className="flex-row items-center gap-3 mb-6">
              <View className="h-10 w-10 bg-white rounded-xl items-center justify-center">
                 <Text className="text-black font-bold text-lg">U</Text>
              </View>
              <Text className="text-white text-3xl font-bold tracking-tight">URBAN OASIS</Text>
           </View>

           <Text className="text-white text-4xl font-light leading-none mb-4">
             Design your <Text className="font-bold text-white">dream sanctuary.</Text>
           </Text>
           <Text className="text-zinc-400 text-lg mb-8 leading-6">
             Transform your home with expert renovations and modern interior design in Harare and Bulawayo.
           </Text>

           <TouchableOpacity 
             onPress={() => navigation.navigate('Login')}
             className="bg-white h-16 rounded-full flex-row items-center justify-center relative overflow-hidden active:scale-95 transition-transform"
           >
              <Text className="text-black font-semibold text-lg mr-2">Get Started</Text>
              <ArrowRight size={20} color="black" />
           </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}
