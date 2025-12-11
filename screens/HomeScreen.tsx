import { View, Text, ScrollView } from 'react-native';
import Header from '../components/Header';
import ActiveProjectCard from '../components/ActiveProjectCard';
import ServiceList from '../components/ServiceList';
import InspirationFeed from '../components/InspirationFeed';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-zinc-50">
      <Header />
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={{ paddingBottom: 100 }} 
        showsVerticalScrollIndicator={false}
      >
        <View className="mt-8 px-6 mb-4 flex-row justify-between items-end">
          <Text className="text-lg font-medium tracking-tight text-zinc-900">Active Project</Text>
          <View className="bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100 flex-row items-center gap-1">
             <View className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
             <Text className="text-xs text-emerald-600 font-medium">Live</Text>
          </View>
        </View>

        <ActiveProjectCard />
        <ServiceList />
        
        {/* Client Stories */}
        <View className="mb-8 pl-6">
           <Text className="text-lg font-medium tracking-tight text-zinc-900 mb-4 pr-6">Client Stories</Text>
           <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 24, gap: 16 }}>
              <View className="w-[280px] bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm">
                 <View className="flex-row gap-1 mb-3">
                    {[1,2,3,4,5].map(i => <View key={i} className="w-3 h-3 bg-amber-400 rounded-full" />)}
                 </View>
                 <Text className="text-zinc-600 text-sm leading-6 italic mb-4">"Managing a renovation from the UK was worrying, but they made it seamless."</Text>
                 <View className="flex-row items-center gap-3">
                    <View className="w-8 h-8 bg-zinc-900 rounded-full items-center justify-center"><Text className="text-white text-xs font-serif">T</Text></View>
                    <View>
                       <Text className="text-xs font-bold text-zinc-900">Tariro M.</Text>
                       <Text className="text-[10px] text-zinc-500">Diaspora Client (UK)</Text>
                    </View>
                 </View>
              </View>

              <View className="w-[280px] bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm">
                 <View className="flex-row gap-1 mb-3">
                    {[1,2,3,4,5].map(i => <View key={i} className="w-3 h-3 bg-amber-400 rounded-full" />)}
                 </View>
                 <Text className="text-zinc-600 text-sm leading-6 italic mb-4">"They transformed our Chisipite home completely. The kitchen finish is world-class."</Text>
                 <View className="flex-row items-center gap-3">
                    <View className="w-8 h-8 bg-zinc-900 rounded-full items-center justify-center"><Text className="text-white text-xs font-serif">N</Text></View>
                    <View>
                       <Text className="text-xs font-bold text-zinc-900">Mrs. Ndlovu</Text>
                       <Text className="text-[10px] text-zinc-500">Harare</Text>
                    </View>
                 </View>
              </View>
           </ScrollView>
        </View>

        <InspirationFeed />
      </ScrollView>
    </View>
  );
}
