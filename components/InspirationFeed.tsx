import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Heart, ArrowRight, MapPin } from 'lucide-react-native';

const items = [
  {
    id: 1,
    title: 'Borrowdale Brooke',
    desc: 'Full Kitchen Renovation',
    tag: 'Kitchen',
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Avondale Cluster Home',
    desc: 'Full Interior Fit-out',
    tag: 'Interior',
    img: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'Bulawayo Family Home',
    desc: 'Living Room & Ceilings',
    tag: 'Living Room',
    img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=800'
  }
];

export default function InspirationFeed() {
  return (
    <View className="px-6 pb-24">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-lg font-medium tracking-tight text-zinc-900">Recent Projects</Text>
        <TouchableOpacity className="flex-row items-center gap-1">
          <Text className="text-xs font-medium text-zinc-500">View All</Text>
          <ArrowRight size={12} color="#71717a" />
        </TouchableOpacity>
      </View>

      <View className="gap-6">
        {items.map((item) => (
          <View key={item.id}>
            <TouchableOpacity activeOpacity={0.9} className="relative w-full h-64 rounded-2xl overflow-hidden mb-3 shadow-sm">
              <Image source={{ uri: item.img }} className="w-full h-full" resizeMode="cover" />
              <View className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <TouchableOpacity className="absolute top-3 right-3 bg-white/20 p-2 rounded-full border border-white/30 backdrop-blur-md">
                <Heart size={18} color="white" strokeWidth={1.5} />
              </TouchableOpacity>
              
              <View className="absolute bottom-3 left-3 flex-row items-center gap-2">
                 <View className="bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/20">
                    <Text className="text-[10px] text-white font-medium uppercase tracking-wider">{item.tag}</Text>
                 </View>
              </View>
            </TouchableOpacity>
            
            <View className="flex-row justify-between items-start">
              <View>
                <Text className="text-lg font-medium text-zinc-900">{item.title}</Text>
                <View className="flex-row items-center gap-1 mt-0.5">
                   <MapPin size={12} color="#71717a" />
                   <Text className="text-xs text-zinc-500 font-medium">Zimbabwe</Text>
                   <Text className="text-xs text-zinc-400">• {item.desc}</Text>
                </View>
              </View>
              <TouchableOpacity className="bg-zinc-100 p-2 rounded-full">
                 <ArrowRight size={16} color="#18181b" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
