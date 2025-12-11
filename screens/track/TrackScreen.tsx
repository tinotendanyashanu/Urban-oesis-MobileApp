import { View, Text, ScrollView, Animated } from 'react-native';
import { PieChart, Zap } from 'lucide-react-native';
import TimelineItem from '../../components/TimelineItem';

const timelineData = [
  { title: 'Project Consultation', date: 'Oct 12', status: 'completed', description: 'Initial meeting to discuss requirements, style preferences, and budget.' },
  { title: 'Concept Design', date: 'Oct 20', status: 'completed', description: 'Mood boards and 3D visualizations approved.' },
  { title: 'Material Selection', date: 'Oct 25', status: 'completed', description: 'Granite, tiles, and fixtures selected.' },
  { title: 'Granite Installation', date: 'Today', status: 'in-progress', description: 'Kitchen countertop and island installation in progress. Estimated completion: 2 days.' },
  { title: 'Cabinetry', date: 'Nov 15', status: 'pending', description: 'Custom joinery installation.' },
  { title: 'Final Inspection', date: 'Nov 30', status: 'pending', description: 'Walkthrough and handover.' },
];

export default function TrackScreen() {
  return (
    <View className="flex-1 bg-zinc-50 pt-16">
      <View className="px-6 mb-6">
        <Text className="text-2xl font-semibold text-zinc-900 tracking-tight">Project Tracker</Text>
        <Text className="text-sm text-zinc-500">Harare Villa Renovation</Text>
      </View>
      
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        {/* Live Site Pulse */}
        <View className="mx-6 mb-8 bg-black rounded-2xl p-5 relative overflow-hidden">
            <View className="absolute top-0 right-0 w-40 h-40 bg-zinc-800 rounded-full blur-3xl -mr-10 -mt-10" />
            <View className="flex-row justify-between items-start mb-4">
               <View>
                 <View className="flex-row items-center gap-2 mb-1">
                    <View className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <Text className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">Live Site Activity</Text>
                 </View>
                 <Text className="text-white text-lg font-medium">Workers are on site</Text>
               </View>
               <Zap size={20} color="#fbbf24" fill="#fbbf24" />
            </View>
            <View className="flex-row gap-3">
               <View className="flex-row -space-x-3">
                  {[1,2,3].map(i => (
                    <View key={i} className="w-8 h-8 rounded-full bg-zinc-700 border-2 border-zinc-900" />
                  ))}
               </View>
               <Text className="text-zinc-400 text-xs self-center">+ 2 others</Text>
            </View>
        </View>

        {/* Smart Budget */}
        <View className="mx-6 mb-8">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-lg font-medium text-zinc-900">Smart Budget</Text>
                <Text className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">On Track</Text>
            </View>
            <View className="flex-row bg-white p-4 rounded-2xl border border-zinc-100 shadow-sm items-center gap-4">
                <View className="relative w-16 h-16 items-center justify-center border-4 border-indigo-100 rounded-full"> 
                   <PieChart size={24} color="#6366f1" />
                </View>
                <View className="flex-1">
                   <View className="flex-row justify-between mb-1">
                     <Text className="text-sm text-zinc-500">Spent</Text>
                     <Text className="text-sm font-medium text-zinc-900">$12,450</Text>
                   </View>
                   <View className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                     <View className="w-[65%] h-full bg-indigo-500 rounded-full" />
                   </View>
                   <View className="flex-row justify-between mt-1">
                     <Text className="text-xs text-zinc-400">Total Budget</Text>
                     <Text className="text-xs font-medium text-zinc-400">$20,000</Text>
                   </View>
                </View>
            </View>
        </View>

        {/* Timeline */}
        <View className="px-6">
            <Text className="text-lg font-medium text-zinc-900 mb-4">Timeline</Text>
            {timelineData.map((item, index) => (
                <TimelineItem 
                   key={item.title} 
                   {...item} 
                   status={item.status as any}
                   isLast={index === timelineData.length - 1} 
                />
            ))}
        </View>
      </ScrollView>
    </View>
  );
}
