import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { ChefHat, Droplets, BoxSelect, Lightbulb, Gem, Store, ArrowRight } from 'lucide-react-native';

const services = [
  { 
    id: 1, 
    name: 'Fitted Kitchens', 
    icon: ChefHat, 
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: 2, 
    name: 'Modern Bathrooms', 
    icon: Droplets, 
    img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' 
  },
  { 
    id: 3, 
    name: 'Built-in Cupboards', 
    icon: BoxSelect, 
    img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' 
  },
  { 
    id: 4, 
    name: 'Ceilings & Lighting', 
    icon: Lightbulb, 
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: 5, 
    name: 'Granite & Stone', 
    icon: Gem, 
    img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' 
  },
  { 
    id: 6, 
    name: 'Shop Fitting', 
    icon: Store, 
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' 
  },
];

export default function ServiceList() {
  return (
    <View className="mb-8 pl-6">
      <View className="flex-row justify-between items-center pr-6 mb-4">
        <Text className="text-lg font-medium tracking-tight text-zinc-900">Our Services</Text>
        <TouchableOpacity className="flex-row items-center gap-1">
            <Text className="text-xs font-medium text-zinc-500">View All</Text>
            <ArrowRight size={12} color="#71717a" />
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 24, gap: 16 }}>
        {services.map((service) => (
          <TouchableOpacity key={service.id} className="min-w-[150px] h-[200px] rounded-2xl relative overflow-hidden active:scale-95 transition-transform">
            <Image source={{ uri: service.img }} className="absolute inset-0 w-full h-full" resizeMode="cover" />
            <View className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <View className="absolute bottom-4 left-4 z-10">
              <View className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md items-center justify-center mb-2 border border-white/20">
                 <service.icon size={16} color="white" strokeWidth={1.5} />
              </View>
              <Text className="text-white text-sm font-medium leading-tight">{service.name.replace(' ', '\n')}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
