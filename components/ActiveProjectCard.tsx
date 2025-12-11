import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowUpRight, Camera, PlayCircle, Receipt } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export default function ActiveProjectCard() {
  return (
    <View className="bg-zinc-900 rounded-2xl p-5 shadow-lg relative overflow-hidden mb-8 mx-6">
      {/* Subtle Mesh Background */}
      <View className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -mr-16 -mt-16" />
      
      <View className="relative z-10">
        <View className="flex-row justify-between items-start mb-6">
          <View>
            <Text className="text-base font-medium tracking-tight text-white">Harare Villa Renovation</Text>
            <Text className="text-xs text-zinc-400 mt-1">Order #8832 • Kitchen & Dining</Text>
          </View>
          <TouchableOpacity className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
            <ArrowUpRight size={18} color="white" strokeWidth={1.5} />
          </TouchableOpacity>
        </View>

        {/* Progress Visualization */}
        <View className="mb-5">
          <View className="flex-row justify-between mb-2">
            <Text className="text-xs text-zinc-400">Design</Text>
            <Text className="text-xs text-white font-medium">Installation</Text>
            <Text className="text-xs text-zinc-400">Finish</Text>
          </View>
          <View className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden flex-row">
            <View className="h-full bg-white w-[65%] rounded-full relative">
               <View className="absolute right-0 top-0 bottom-0 w-2 bg-indigo-500" />
            </View>
          </View>
          <Text className="text-xs text-zinc-300 mt-2 font-light">
            Current phase: <Text className="text-white font-normal">Granite Stone Fitting</Text>
          </Text>
        </View>

        {/* Quick Actions Grid */}
        <View className="flex-row gap-2 mt-4 justify-between">
           <QuickAction icon={Camera} label="Site Photos" />
           <QuickAction icon={PlayCircle} label="Daily Video" />
           <QuickAction icon={Receipt} label="Payments" />
        </View>
      </View>
    </View>
  );
}

function QuickAction({ icon: Icon, label }: { icon: any, label: string }) {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    if (label === 'Site Photos') {
        navigation.navigate('ARVisualizer');
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} className="bg-white/5 border border-white/10 rounded-xl p-3 flex-1 flex-col items-center justify-center gap-2">
      <Icon size={18} color="#a5b4fc" strokeWidth={1.5} />
      <Text className="text-[10px] text-zinc-300">{label}</Text>
    </TouchableOpacity>
  );
}
