import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Bell, Truck, FileText, CheckCircle2 } from 'lucide-react-native';

const notifications = [
    { id: 1, icon: Truck, color: '#f59e0b', title: 'Delivery Arrived', desc: 'Granite slab delivery has arrived at site.', time: '2m ago', read: false },
    { id: 2, icon: CheckCircle2, color: '#10b981', title: 'Phase Complete', desc: 'Kitchen Concept Design has been approved.', time: '1h ago', read: true },
    { id: 3, icon: FileText, color: '#6366f1', title: 'New Invoice', desc: 'Invoice #8832 is ready for payment.', time: '5h ago', read: true },
];

export default function NotificationsScreen({ navigation }: any) {
  return (
    <View className="flex-1 bg-zinc-50">
        <View className="pt-12 pb-4 px-6 bg-white border-b border-zinc-100 flex-row items-center">
            <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
               <Text className="text-indigo-600 font-medium">Close</Text>
            </TouchableOpacity>
            <Text className="text-lg font-semibold text-zinc-900">Notifications</Text>
        </View>

        <ScrollView contentContainerStyle={{ padding: 24 }}>
           {notifications.map(item => (
               <TouchableOpacity key={item.id} className={`flex-row p-4 rounded-xl border mb-3 ${item.read ? 'bg-white border-zinc-100' : 'bg-indigo-50 border-indigo-100'}`}>
                   <View className="w-10 h-10 rounded-full bg-white items-center justify-center border border-zinc-100 shadow-sm mr-3">
                      <item.icon size={20} color={item.color} />
                   </View>
                   <View className="flex-1">
                      <View className="flex-row justify-between items-start">
                         <Text className={`font-medium text-base ${item.read ? 'text-zinc-900' : 'text-indigo-900'}`}>{item.title}</Text>
                         <Text className="text-xs text-zinc-400">{item.time}</Text>
                      </View>
                      <Text className="text-sm text-zinc-500 mt-0.5 leading-5">{item.desc}</Text>
                   </View>
                   {!item.read && <View className="w-2 h-2 rounded-full bg-indigo-500 mt-2" />}
               </TouchableOpacity>
           ))}
        </ScrollView>
    </View>
  );
}
