import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6 bg-white">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-blue-500 rounded-full items-center justify-center mr-3">
                <Text className="text-white font-bold text-lg">A</Text>
              </View>
              <View>
                <Text className="text-gray-600 text-sm">おかえりなさい</Text>
                <Text className="text-gray-900 font-semibold text-lg">Akira さん</Text>
              </View>
            </View>
            <TouchableOpacity className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <Ionicons name="notifications-outline" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress Overview */}
        <View className="px-6 py-4">
          <Text className="text-gray-900 font-bold text-xl mb-4">今日の学習状況</Text>
          <View className="bg-white rounded-2xl p-6 shadow-sm">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-gray-600 text-sm">今日の進捗</Text>
              <Text className="text-blue-600 font-semibold">75%</Text>
            </View>
            <View className="w-full h-2 bg-gray-200 rounded-full mb-4">
              <View className="w-3/4 h-2 bg-blue-500 rounded-full"></View>
            </View>
            <View className="flex-row justify-between">
              <View className="items-center">
                <Text className="text-2xl font-bold text-gray-900">3</Text>
                <Text className="text-gray-600 text-xs">完了レッスン</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-orange-500">45</Text>
                <Text className="text-gray-600 text-xs">学習分数</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-green-500">7</Text>
                <Text className="text-gray-600 text-xs">連続日数</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-6 py-4">
          <Text className="text-gray-900 font-bold text-xl mb-4">クイックアクション</Text>
          <View className="flex-row justify-between">
            <TouchableOpacity className="flex-1 bg-blue-500 rounded-xl p-4 mr-2 items-center">
              <Ionicons name="play-circle" size={32} color="white" />
              <Text className="text-white font-semibold mt-2">レッスン開始</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-purple-500 rounded-xl p-4 ml-2 items-center">
              <Ionicons name="library" size={32} color="white" />
              <Text className="text-white font-semibold mt-2">復習</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Learning Stats Cards */}
        <View className="px-6 py-4">
          <View className="flex-row justify-between mb-4">
            <View className="flex-1 bg-white rounded-xl p-4 mr-2 items-center shadow-sm">
              <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mb-2">
                <Ionicons name="trophy" size={24} color="#22C55E" />
              </View>
              <Text className="text-gray-900 font-bold text-lg">12</Text>
              <Text className="text-gray-600 text-xs text-center">獲得バッジ</Text>
            </View>
            <View className="flex-1 bg-white rounded-xl p-4 ml-2 items-center shadow-sm">
              <View className="w-12 h-12 bg-orange-100 rounded-full items-center justify-center mb-2">
                <Ionicons name="flame" size={24} color="#F97316" />
              </View>
              <Text className="text-gray-900 font-bold text-lg">328</Text>
              <Text className="text-gray-600 text-xs text-center">学習ポイント</Text>
            </View>
          </View>
        </View>

        {/* Recent Courses */}
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-gray-900 font-bold text-xl">最近の学習</Text>
            <TouchableOpacity>
              <Text className="text-blue-600 font-medium">すべて見る</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            className="bg-white rounded-xl p-4 mb-3 shadow-sm"
            onPress={() => router.push('/goal-detail?id=1')}
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-blue-100 rounded-lg items-center justify-center mr-3">
                <Ionicons name="code" size={24} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-900 font-semibold mb-1">JavaScript基礎</Text>
                <Text className="text-gray-600 text-sm mb-2">第3章: 関数とスコープ</Text>
                <View className="flex-row items-center">
                  <View className="w-20 h-1.5 bg-gray-200 rounded-full mr-2">
                    <View className="w-3/5 h-1.5 bg-blue-500 rounded-full"></View>
                  </View>
                  <Text className="text-gray-500 text-xs">60%</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            className="bg-white rounded-xl p-4 mb-3 shadow-sm"
            onPress={() => router.push('/goal-detail?id=2')}
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-green-100 rounded-lg items-center justify-center mr-3">
                <Ionicons name="leaf" size={24} color="#22C55E" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-900 font-semibold mb-1">React Native入門</Text>
                <Text className="text-gray-600 text-sm mb-2">第1章: 環境構築</Text>
                <View className="flex-row items-center">
                  <View className="w-20 h-1.5 bg-gray-200 rounded-full mr-2">
                    <View className="w-full h-1.5 bg-green-500 rounded-full"></View>
                  </View>
                  <Text className="text-gray-500 text-xs">完了</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Weekly Goal */}
        <View className="px-6 py-4 pb-8">
          <Text className="text-gray-900 font-bold text-xl mb-4">今週の目標</Text>
          <View className="bg-gradient-to-r from-purple-500 to-pink-500 bg-purple-500 rounded-xl p-6">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-white font-semibold text-lg">週5日の学習</Text>
              <Ionicons name="calendar" size={24} color="white" />
            </View>
            <Text className="text-purple-100 text-sm mb-4">
              今週はあと2日！目標達成まであと少しです。
            </Text>
            <View className="flex-row items-center">
              <View className="w-full h-2 bg-white bg-opacity-30 rounded-full mr-3">
                <View className="w-3/5 h-2 bg-white rounded-full"></View>
              </View>
              <Text className="text-white font-medium">5/7</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

