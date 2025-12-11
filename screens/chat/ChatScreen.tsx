import { View, Text, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { Search, Bot, Mic } from 'lucide-react-native';

const conversations = [
  { id: 1, name: 'DesignBot', msg: 'I suggest a satin finish for the cabinets.', time: 'Now', isBot: true, unread: 0 },
  { id: 2, name: 'Lead Architect', msg: 'Blueprints have been updated.', time: '10:30 AM', isBot: false, unread: 2 },
  { id: 3, name: 'Site Manager', msg: 'Material delivery scheduled for 2pm.', time: 'Yesterday', isBot: false, unread: 0 },
  { id: 4, name: 'Billing', msg: 'Invoice #8832 payment received.', time: 'Mon', isBot: false, unread: 0 },
];

export default function ChatScreen() {
  return (
    <View className="flex-1 bg-zinc-50 pt-16">
      <View className="px-6 mb-6">
        <Text className="text-2xl font-semibold text-zinc-900 tracking-tight">Messages</Text>
      </View>

      <View className="px-6 mb-6">
         <View className="flex-row items-center bg-white border border-zinc-200 rounded-xl px-3 py-2.5 shadow-sm">
            <Search size={18} color="#a1a1aa" />
            <TextInput 
              placeholder="Search conversations..." 
              className="flex-1 ml-2 text-zinc-900 text-sm"
              placeholderTextColor="#a1a1aa"
            />
            <Mic size={18} color="#a1a1aa" />
         </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
         {conversations.map((chat) => (
             <TouchableOpacity key={chat.id} className="flex-row items-center px-6 py-4 bg-white border-b border-zinc-50 active:bg-zinc-50">
                 <View className={`w-12 h-12 rounded-full items-center justify-center ${chat.isBot ? 'bg-indigo-100' : 'bg-zinc-200'}`}>
                    {chat.isBot ? <Bot size={24} color="#4f46e5" /> : <Text className="text-zinc-600 font-semibold text-lg">{chat.name[0]}</Text>}
                 </View>
                 <View className="flex-1 ml-4">
                    <View className="flex-row justify-between items-center mb-1">
                        <Text className="text-base font-medium text-zinc-900">{chat.name}</Text>
                        <Text className="text-xs text-zinc-400">{chat.time}</Text>
                    </View>
                    <Text className="text-sm text-zinc-500" numberOfLines={1}>{chat.msg}</Text>
                 </View>
                 {chat.unread > 0 && (
                     <View className="w-5 h-5 bg-rose-500 rounded-full items-center justify-center ml-2">
                        <Text className="text-[10px] text-white font-bold">{chat.unread}</Text>
                     </View>
                 )}
             </TouchableOpacity>
         ))}
      </ScrollView>
    </View>
  );
}
