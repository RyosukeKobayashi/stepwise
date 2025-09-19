import { ScrollView, View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

interface GoalDetail {
  id: string;
  title: string;
  description: string;
  category: string;
  progress: number;
  target_date: string;
  target_hours: number;
  current_progress: number;
  status: 'active' | 'completed' | 'paused';
  created_at: string;
}

// Mock data - 実際のアプリではAPIから取得
const mockGoalDetails: Record<string, GoalDetail> = {
  '1': {
    id: '1',
    title: 'JavaScript マスター',
    description: 'JavaScript の基礎から応用まで幅広く学習し、実践的なスキルを身につける',
    category: 'programming',
    progress: 65,
    target_date: '2024-12-31',
    target_hours: 100,
    current_progress: 65,
    status: 'active',
    created_at: '2024-09-01',
  },
  '2': {
    id: '2',
    title: 'React Native 基礎習得',
    description: 'React Nativeでモバイルアプリ開発の基本を学び、実際にアプリを作成できるようになる',
    category: 'programming',
    progress: 30,
    target_date: '2024-11-30',
    target_hours: 80,
    current_progress: 24,
    status: 'active',
    created_at: '2024-08-15',
  },
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'programming': return 'code';
    case 'language': return 'globe';
    case 'certification': return 'ribbon';
    default: return 'book';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'programming': return { bg: 'bg-blue-100', icon: '#3B82F6', progress: 'bg-blue-500' };
    case 'language': return { bg: 'bg-green-100', icon: '#22C55E', progress: 'bg-green-500' };
    case 'certification': return { bg: 'bg-purple-100', icon: '#8B5CF6', progress: 'bg-purple-500' };
    default: return { bg: 'bg-gray-100', icon: '#6B7280', progress: 'bg-gray-500' };
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return { bg: 'bg-green-100', text: 'text-green-800', label: 'アクティブ' };
    case 'completed': return { bg: 'bg-blue-100', text: 'text-blue-800', label: '完了' };
    case 'paused': return { bg: 'bg-yellow-100', text: 'text-yellow-800', label: '一時停止' };
    default: return { bg: 'bg-gray-100', text: 'text-gray-800', label: '不明' };
  }
};

export default function GoalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const goalId = Array.isArray(id) ? id[0] : id || '1';
  const [goal] = useState<GoalDetail>(mockGoalDetails[goalId] || mockGoalDetails['1']);
  
  const colors = getCategoryColor(goal.category);
  const statusColor = getStatusColor(goal.status);
  
  const daysLeft = Math.ceil((new Date(goal.target_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  const progressPercentage = goal.target_hours > 0 ? Math.round((goal.current_progress / goal.target_hours) * 100) : 0;
  
  const handleStartStudy = () => {
    Alert.alert('学習開始', '学習セッション機能は後で実装されます');
  };
  
  const handleEdit = () => {
    router.push('/goal-form');
  };
  
  const handleDelete = () => {
    Alert.alert(
      '目標を削除',
      'この目標を削除しますか？この操作は元に戻せません。',
      [
        { text: 'キャンセル', style: 'cancel' },
        { text: '削除', style: 'destructive', onPress: () => {
          router.back();
        }},
      ]
    );
  };
  
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6 bg-white">
          <View className="flex-row items-center justify-between mb-4">
            <TouchableOpacity 
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={20} color="#6B7280" />
            </TouchableOpacity>
            <View className="flex-row">
              <TouchableOpacity 
                className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-2"
                onPress={handleEdit}
              >
                <Ionicons name="create" size={20} color="#6B7280" />
              </TouchableOpacity>
              <TouchableOpacity 
                className="w-10 h-10 bg-red-100 rounded-full items-center justify-center"
                onPress={handleDelete}
              >
                <Ionicons name="trash" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          </View>
          
          <View className="flex-row items-center mb-4">
            <View className={`w-16 h-16 ${colors.bg} rounded-2xl items-center justify-center mr-4`}>
              <Ionicons name={getCategoryIcon(goal.category) as any} size={32} color={colors.icon} />
            </View>
            <View className="flex-1">
              <Text className="text-gray-900 font-bold text-2xl mb-1">{goal.title}</Text>
              <View className={`${statusColor.bg} px-3 py-1 rounded-full self-start`}>
                <Text className={`${statusColor.text} text-xs font-medium`}>{statusColor.label}</Text>
              </View>
            </View>
          </View>
          
          {goal.description && (
            <Text className="text-gray-600 text-base mb-4">{goal.description}</Text>
          )}
        </View>

        {/* Progress Overview */}
        <View className="px-6 py-4">
          <View className="bg-white rounded-2xl p-6 shadow-sm mb-4">
            <Text className="text-gray-900 font-bold text-lg mb-4">進捗状況</Text>
            
            <View className="mb-4">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-gray-600 text-sm">学習時間</Text>
                <Text className="text-blue-600 font-semibold">{goal.current_progress}h / {goal.target_hours}h</Text>
              </View>
              <View className="w-full h-2 bg-gray-200 rounded-full">
                <View 
                  className={`h-2 ${colors.progress} rounded-full`}
                  style={{ width: `${progressPercentage}%` }}
                />
              </View>
              <Text className="text-center text-gray-500 text-sm mt-2">{progressPercentage}% 完了</Text>
            </View>
            
            <View className="flex-row justify-between">
              <View className="items-center">
                <Text className="text-2xl font-bold text-gray-900">{daysLeft > 0 ? daysLeft : 0}</Text>
                <Text className="text-gray-600 text-xs">残り日数</Text>
              </View>
              <View className="items-center">
                <Text className="text-lg font-bold text-orange-600">{goal.target_date.split('-')[1]}/{goal.target_date.split('-')[2]}</Text>
                <Text className="text-gray-600 text-xs">目標日</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-green-600">1.2</Text>
                <Text className="text-gray-600 text-xs">日平均時間</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="px-6 py-4">
          <TouchableOpacity 
            className="bg-blue-500 rounded-xl p-4 items-center mb-3"
            onPress={handleStartStudy}
          >
            <View className="flex-row items-center">
              <Ionicons name="play-circle" size={24} color="white" />
              <Text className="text-white font-semibold text-lg ml-2">学習を開始する</Text>
            </View>
          </TouchableOpacity>
          
          <View className="flex-row justify-between">
            <TouchableOpacity className="flex-1 bg-purple-100 rounded-xl p-4 mr-2 items-center">
              <Ionicons name="analytics" size={24} color="#8B5CF6" />
              <Text className="text-purple-700 font-semibold mt-2">詳細統計</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-green-100 rounded-xl p-4 ml-2 items-center">
              <Ionicons name="chatbubble" size={24} color="#22C55E" />
              <Text className="text-green-700 font-semibold mt-2">AI相談</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Study Sessions */}
        <View className="px-6 py-4 pb-8">
          <Text className="text-gray-900 font-bold text-xl mb-4">最近の学習セッション</Text>
          
          <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-gray-900 font-medium">昨日の学習</Text>
              <Text className="text-blue-600 font-semibold">45分</Text>
            </View>
            <Text className="text-gray-600 text-sm">関数とスコープについて学習</Text>
          </View>
          
          <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-gray-900 font-medium">3日前の学習</Text>
              <Text className="text-blue-600 font-semibold">30分</Text>
            </View>
            <Text className="text-gray-600 text-sm">変数とデータ型の復習</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}