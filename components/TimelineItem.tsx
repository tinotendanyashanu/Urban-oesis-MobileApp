import { View, Text } from 'react-native';
import { CheckCircle2, Circle, Clock } from 'lucide-react-native';

interface TimelineItemProps {
  title: string;
  date: string;
  status: 'completed' | 'in-progress' | 'pending';
  description?: string;
  isLast?: boolean;
}

export default function TimelineItem({ title, date, status, description, isLast }: TimelineItemProps) {
  return (
    <View className="flex-row">
      <View className="items-center mr-4">
        <View className={`w-8 h-8 rounded-full items-center justify-center border-2 z-10 bg-white ${
          status === 'completed' ? 'border-emerald-500 bg-emerald-50' : 
          status === 'in-progress' ? 'border-indigo-500 bg-indigo-50' : 'border-zinc-200'
        }`}>
          {status === 'completed' && <CheckCircle2 size={16} color="#10b981" />}
          {status === 'in-progress' && <Clock size={16} color="#6366f1" />}
          {status === 'pending' && <Circle size={16} color="#d4d4d8" />}
        </View>
        {!isLast && <View className={`w-0.5 flex-1 my-1 ${status === 'completed' ? 'bg-emerald-200' : 'bg-zinc-200'}`} />}
      </View>
      <View className="flex-1 pb-8">
        <View className="flex-row justify-between items-start">
             <Text className={`text-base font-medium ${status === 'pending' ? 'text-zinc-400' : 'text-zinc-900'}`}>{title}</Text>
             <Text className="text-xs text-zinc-400 font-medium">{date}</Text>
        </View>
        {description && <Text className="text-sm text-zinc-500 mt-1 leading-5">{description}</Text>}
      </View>
    </View>
  );
}
