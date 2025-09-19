import { ScrollView, View, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useRouter } from 'expo-router';

interface LearningGoal {
  id: string;
  title: string;
  category: string;
  progress: number;
  target_date: string;
  status: 'active' | 'completed' | 'paused';
}

// Mock data - 実際のアプリではAPIから取得
const mockGoals: LearningGoal[] = [
  {
    id: '1',
    title: 'JavaScript マスター',
    category: 'programming',
    progress: 65,
    target_date: '2024-12-31',
    status: 'active',
  },
  {
    id: '2',
    title: 'React Native 基礎習得',
    category: 'programming',
    progress: 30,
    target_date: '2024-11-30',
    status: 'active',
  },
  {
    id: '3',
    title: '英語リスニング向上',
    category: 'language',
    progress: 80,
    target_date: '2024-10-31',
    status: 'active',
  },
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'programming':
      return 'code';
    case 'language':
      return 'globe';
    case 'certification':
      return 'ribbon';
    default:
      return 'book';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'programming':
      return { bg: 'bg-blue-100', icon: '#3B82F6', progress: 'bg-blue-500' };
    case 'language':
      return { bg: 'bg-green-100', icon: '#22C55E', progress: 'bg-green-500' };
    case 'certification':
      return { bg: 'bg-purple-100', icon: '#8B5CF6', progress: 'bg-purple-500' };
    default:
      return { bg: 'bg-gray-100', icon: '#6B7280', progress: 'bg-gray-500' };
  }
};

export default function GoalsScreen() {
  const router = useRouter();
  const [goals, setGoals] = useState<LearningGoal[]>(mockGoals);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');

  const handleAddGoal = () => {
    if (newGoalTitle.trim()) {
      const newGoal: LearningGoal = {
        id: Date.now().toString(),
        title: newGoalTitle,
        category: 'other',
        progress: 0,
        target_date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 months from now
        status: 'active',
      };
      setGoals([newGoal, ...goals]);
      setNewGoalTitle('');
      setShowAddGoal(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6 bg-white">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-gray-900 font-bold text-2xl">学習目標</Text>
              <Text className="text-gray-600 text-sm">あなたの学習ゴールを管理しましょう</Text>
            </View>
            <TouchableOpacity 
              className="w-12 h-12 bg-blue-500 rounded-full items-center justify-center"
              onPress={() => router.push('/goal-form')}
            >
              <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Add New Goal Modal */}
        {showAddGoal && (
          <View className="px-6 py-4 bg-blue-50 border-b border-blue-200">
            <Text className="text-blue-900 font-semibold mb-3">新しい目標を追加</Text>
            <TextInput
              className="bg-white border border-blue-200 rounded-lg px-4 py-3 mb-3"
              placeholder="目標のタイトルを入力してください"
              value={newGoalTitle}
              onChangeText={setNewGoalTitle}
              autoFocus
            />
            <View className="flex-row">
              <TouchableOpacity 
                className="flex-1 bg-blue-500 rounded-lg py-3 mr-2"
                onPress={handleAddGoal}
              >
                <Text className="text-white font-semibold text-center">追加</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                className="flex-1 bg-gray-300 rounded-lg py-3 ml-2"
                onPress={() => {
                  setShowAddGoal(false);
                  setNewGoalTitle('');
                }}
              >
                <Text className="text-gray-700 font-semibold text-center">キャンセル</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Goals Overview */}
        <View className="px-6 py-4">
          <View className="bg-white rounded-2xl p-6 shadow-sm mb-4">
            <Text className="text-gray-900 font-bold text-lg mb-4">目標の概要</Text>
            <View className="flex-row justify-between">
              <View className="items-center">
                <Text className="text-2xl font-bold text-blue-600">{goals.filter(g => g.status === 'active').length}</Text>
                <Text className="text-gray-600 text-xs">アクティブ</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-green-600">{goals.filter(g => g.status === 'completed').length}</Text>
                <Text className="text-gray-600 text-xs">完了</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-orange-600">
                  {Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length) || 0}%
                </Text>
                <Text className="text-gray-600 text-xs">平均進捗</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Goals List */}
        <View className="px-6">
          <Text className="text-gray-900 font-bold text-xl mb-4">あなたの目標</Text>
          {goals.map((goal) => {
            const colors = getCategoryColor(goal.category);
            return (
              <TouchableOpacity 
                key={goal.id}
                className="bg-white rounded-xl p-4 mb-3 shadow-sm"
                onPress={() => {
                  console.log('Goal tapped:', goal.id);
                  router.push(`/goal-detail?id=${goal.id}`);
                }}
              >
                <View className="flex-row items-center">
                  <View className={`w-12 h-12 ${colors.bg} rounded-lg items-center justify-center mr-3`}>
                    <Ionicons name={getCategoryIcon(goal.category) as any} size={24} color={colors.icon} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-900 font-semibold mb-1">{goal.title}</Text>
                    <Text className="text-gray-600 text-sm mb-2">目標日: {goal.target_date}</Text>
                    <View className="flex-row items-center">
                      <View className="flex-1 h-2 bg-gray-200 rounded-full mr-3">
                        <View 
                          className={`h-2 ${colors.progress} rounded-full`}
                          style={{ width: `${goal.progress}%` }}
                        />
                      </View>
                      <Text className="text-gray-500 text-sm font-medium">{goal.progress}%</Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Quick Actions */}
        <View className="px-6 py-4 pb-8">
          <Text className="text-gray-900 font-bold text-xl mb-4">クイックアクション</Text>
          <View className="flex-row justify-between">
            <TouchableOpacity className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 bg-blue-500 rounded-xl p-4 mr-2 items-center">
              <Ionicons name="bulb" size={32} color="white" />
              <Text className="text-white font-semibold mt-2">AIプラン生成</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 bg-green-500 rounded-xl p-4 ml-2 items-center">
              <Ionicons name="trending-up" size={32} color="white" />
              <Text className="text-white font-semibold mt-2">進捗レビュー</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}