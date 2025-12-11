import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { ChevronRight, User, Bell, Shield, Moon, LogOut } from 'lucide-react-native';

export default function SettingsScreen({ navigation }: any) {
  return (
    <View className="flex-1 bg-zinc-50 relative">
      <View className="pt-6 pb-4 px-6 bg-white border-b border-zinc-100 flex-row justify-between items-center">
         <Text className="text-lg font-semibold text-zinc-900">Settings</Text>
         <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-indigo-600 font-medium">Done</Text>
         </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24 }}>
          {/* Profile Card */}
          <View className="flex-row items-center mb-8">
             <View className="w-16 h-16 bg-zinc-900 rounded-full items-center justify-center">
                <Text className="text-white text-xl font-bold">JD</Text>
             </View>
             <View className="ml-4">
                <Text className="text-xl font-semibold text-zinc-900">John Doe</Text>
                <Text className="text-sm text-zinc-500">Premium Member</Text>
             </View>
          </View>

          {/* Settings Groups */}
          <SettingsGroup title="Account">
             <SettingsItem icon={User} label="Personal Information" />
             <SettingsItem icon={Bell} label="Notifications" />
             <SettingsItem icon={Shield} label="Privacy & Security" />
          </SettingsGroup>

          <SettingsGroup title="Preferences">
             <View className="flex-row items-center justify-between py-3 border-b border-zinc-100 last:border-0">
                <View className="flex-row items-center">
                   <View className="w-8 h-8 rounded-full bg-zinc-100 items-center justify-center mr-3">
                      <Moon size={18} color="#52525b" />
                   </View>
                   <Text className="text-base text-zinc-900">Dark Mode</Text>
                </View>
                <Switch trackColor={{ false: '#e4e4e7', true: '#4f46e5' }} />
             </View>
          </SettingsGroup>

          <TouchableOpacity className="mt-8 flex-row items-center justify-center p-4 bg-rose-50 rounded-xl border border-rose-100">
             <LogOut size={18} color="#e11d48" />
             <Text className="text-rose-600 font-medium ml-2">Sign Out</Text>
          </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

function SettingsGroup({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <View className="mb-6">
           <Text className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2 ml-1">{title}</Text>
           <View className="bg-white rounded-2xl px-4 py-1 shadow-sm border border-zinc-100">
              {children}
           </View>
        </View>
    );
}

function SettingsItem({ icon: Icon, label }: { icon: any, label: string }) {
    return (
        <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-zinc-100 last:border-0 border-solid">
           <View className="flex-row items-center">
              <View className="w-8 h-8 rounded-full bg-zinc-100 items-center justify-center mr-3">
                 <Icon size={18} color="#52525b" />
              </View>
              <Text className="text-base text-zinc-900">{label}</Text>
           </View>
           <ChevronRight size={18} color="#d4d4d8" />
        </TouchableOpacity>
    );
}
