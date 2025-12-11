import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Heart, Maximize2, Sparkles } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = width / 2 - 24;

const moodBoardItems = [
  { id: 1, img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', height: 200, tag: 'Modern' },
  { id: 2, img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', height: 260, tag: 'Minimal' },
  { id: 3, img: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', height: 180, tag: 'Boho' },
  { id: 4, img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', height: 240, tag: 'Luxury' },
  { id: 5, img: 'https://images.unsplash.com/photo-1616594039964-40891a9081c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', height: 220, tag: 'Scandinavian' },
  { id: 6, img: 'https://images.unsplash.com/photo-1595526114035-0d45ed56cebf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', height: 200, tag: 'Industrial' },
];

export default function ExploreScreen() {
  return (
    <View className="flex-1 bg-zinc-50 pt-16">
      <View className="px-6 mb-6 flex-row justify-between items-center">
         <View>
            <Text className="text-2xl font-semibold text-zinc-900 tracking-tight">Explore</Text>
            <Text className="text-sm text-zinc-500">Discover your dream space</Text>
         </View>
         <TouchableOpacity className="bg-zinc-900 p-2.5 rounded-full">
            <Sparkles size={20} color="white" />
         </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        <View className="flex-row gap-4">
          <View className="flex-1 gap-4">
             {moodBoardItems.filter((_, i) => i % 2 === 0).map(item => <MoodItem key={item.id} item={item} />)}
          </View>
          <View className="flex-1 gap-4">
             {moodBoardItems.filter((_, i) => i % 2 !== 0).map(item => <MoodItem key={item.id} item={item} />)}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function MoodItem({ item }: { item: any }) {
  return (
    <View className="relative w-full rounded-2xl overflow-hidden bg-white shadow-sm" style={{ height: item.height }}>
      <Image source={{ uri: item.img }} className="w-full h-full" resizeMode="cover" />
      <View className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      <View className="absolute top-2 right-2 flex-col gap-2">
         <TouchableOpacity className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/20">
            <Heart size={14} color="white" />
         </TouchableOpacity>
         <TouchableOpacity className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/20">
            <Maximize2 size={14} color="white" />
         </TouchableOpacity>
      </View>
      <View className="absolute bottom-3 left-3">
         <View className="bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md border border-white/10">
            <Text className="text-[10px] text-white font-medium uppercase tracking-wide">{item.tag}</Text>
         </View>
      </View>
    </View>
  );
}
