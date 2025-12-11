import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Camera, X, Box, Move } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function ARVisualizerScreen() {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-black relative">
      {/* Mock Camera Feed (Image) */}
      <Image 
         source={{ uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }} 
         className="absolute inset-0 w-full h-full opacity-60"
         resizeMode="cover"
      />
      
      {/* AR Overlay UI */}
      <View className="flex-1 justify-between p-6 pt-12">
         <View className="flex-row justify-between items-start">
             <TouchableOpacity onPress={() => navigation.goBack()} className="bg-black/40 p-2 rounded-full backdrop-blur-md">
                <X size={24} color="white" />
             </TouchableOpacity>
             <View className="bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-md">
                <Text className="text-white text-xs font-medium">AR Mode Active</Text>
             </View>
         </View>

         {/* 3D Object Placeholder */}
         <View className="items-center justify-center absolute top-1/3 left-1/4">
             <View className="w-64 h-48 border-2 border-white/50 border-dashed rounded-xl bg-indigo-500/20 items-center justify-center relative">
                 <Box size={40} color="white" />
                 <Text className="text-white text-sm font-medium mt-2">Velvet Armchair</Text>
                 <View className="absolute -bottom-4 bg-white rounded-full p-2 shadow-xl">
                    <Move size={20} color="black" />
                 </View>
             </View>
         </View>

         <View className="bg-white rounded-2xl p-4 flex-row items-center gap-4 shadow-xl">
             <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }} 
                className="w-16 h-16 rounded-xl bg-zinc-100"
             />
             <View className="flex-1">
                <Text className="text-zinc-900 font-semibold text-lg">Velvet Armchair</Text>
                <Text className="text-zinc-500">$899.00 • In Stock</Text>
             </View>
             <TouchableOpacity className="bg-zinc-900 px-4 py-2 rounded-lg">
                <Text className="text-white font-medium">Place</Text>
             </TouchableOpacity>
         </View>
      </View>
    </View>
  );
}
