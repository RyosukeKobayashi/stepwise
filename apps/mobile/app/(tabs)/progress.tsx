import { ScrollView, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

type WeeklyStatData = {
  day: string;
  minutes: number;
  completed: boolean;
};

type MonthlyStatData = {
  week: string;
  totalMinutes: number;
  averageDaily: number;
  daysStudied: number;
};

type YearlyStatData = {
  month: string;
  totalMinutes: number;
  goals: number;
  completed: number;
};

type HeatmapDayData = {
  date: string;
  minutes: number;
  level: number;
};

type BadgeData = {
  id: string;
  title: string;
  icon: string;
  color: string;
  earned: boolean;
};

const screenWidth = Dimensions.get('window').width;
const heatmapCellSize = (screenWidth - 64) / 7; // 7 days per week, accounting for padding

// Mock data for heatmap (GitHub-style contribution graph)
const generateHeatmapData = (): HeatmapDayData[][] => {
  const data: HeatmapDayData[][] = [];
  const today = new Date();
  
  for (let i = 0; i < 12; i++) { // 12 weeks
    const week: HeatmapDayData[] = [];
    for (let j = 0; j < 7; j++) { // 7 days
      const date = new Date(today);
      date.setDate(today.getDate() - (11 - i) * 7 - (6 - j));
      
      // Random study minutes (0-120)
      const minutes = Math.random() > 0.3 ? Math.floor(Math.random() * 120) : 0;
      
      week.push({
        date: date.toISOString().split('T')[0],
        minutes,
        level: minutes === 0 ? 0 : minutes < 30 ? 1 : minutes < 60 ? 2 : minutes < 90 ? 3 : 4
      });
    }
    data.push(week);
  }
  
  return data;
};

const getHeatmapColor = (level: number) => {
  switch (level) {
    case 0: return '#F3F4F6'; // gray-100
    case 1: return '#DBEAFE'; // blue-100
    case 2: return '#93C5FD'; // blue-300
    case 3: return '#3B82F6'; // blue-500
    case 4: return '#1D4ED8'; // blue-700
    default: return '#F3F4F6';
  }
};

const mockWeeklyStats: WeeklyStatData[] = [
  { day: '月', minutes: 45, completed: true },
  { day: '火', minutes: 60, completed: true },
  { day: '水', minutes: 30, completed: true },
  { day: '木', minutes: 0, completed: false },
  { day: '金', minutes: 75, completed: true },
  { day: '土', minutes: 20, completed: false },
  { day: '日', minutes: 90, completed: true },
];

const mockMonthlyStats: MonthlyStatData[] = [
  { week: '第1週', totalMinutes: 280, averageDaily: 40, daysStudied: 5 },
  { week: '第2週', totalMinutes: 315, averageDaily: 45, daysStudied: 6 },
  { week: '第3週', totalMinutes: 210, averageDaily: 30, daysStudied: 4 },
  { week: '第4週', totalMinutes: 385, averageDaily: 55, daysStudied: 7 },
];

const mockYearlyStats: YearlyStatData[] = [
  { month: '1月', totalMinutes: 1200, goals: 2, completed: 1 },
  { month: '2月', totalMinutes: 1450, goals: 3, completed: 2 },
  { month: '3月', totalMinutes: 980, goals: 2, completed: 1 },
  { month: '4月', totalMinutes: 1680, goals: 4, completed: 3 },
  { month: '5月', totalMinutes: 1320, goals: 3, completed: 2 },
  { month: '6月', totalMinutes: 1550, goals: 3, completed: 3 },
  { month: '7月', totalMinutes: 1750, goals: 4, completed: 2 },
  { month: '8月', totalMinutes: 1420, goals: 3, completed: 3 },
  { month: '9月', totalMinutes: 1890, goals: 5, completed: 4 },
  { month: '10月', totalMinutes: 320, goals: 1, completed: 0 }, // Current month
];

const mockBadges: BadgeData[] = [
  { id: '1', title: '初回学習', icon: 'star', color: '#F59E0B', earned: true },
  { id: '2', title: '7日連続', icon: 'flame', color: '#EF4444', earned: true },
  { id: '3', title: '30日連続', icon: 'trophy', color: '#F59E0B', earned: false },
  { id: '4', title: '100時間達成', icon: 'time', color: '#8B5CF6', earned: true },
  { id: '5', title: '朝型人間', icon: 'sunny', color: '#F97316', earned: false },
  { id: '6', title: '夜型人間', icon: 'moon', color: '#6366F1', earned: true },
];

export default function ProgressScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');
  const heatmapData = generateHeatmapData();
  
  const totalMinutesThisWeek = mockWeeklyStats.reduce((sum, day) => sum + day.minutes, 0);
  const completedDays = mockWeeklyStats.filter(day => day.completed).length;
  const currentStreak = 7; // Mock data
  
  const totalMinutesThisMonth = mockMonthlyStats.reduce((sum, week) => sum + (week.totalMinutes || 0), 0);
  const totalMinutesThisYear = mockYearlyStats.reduce((sum, month) => sum + (month.totalMinutes || 0), 0);
  const totalGoalsThisYear = mockYearlyStats.reduce((sum, month) => sum + (month.goals || 0), 0);
  const completedGoalsThisYear = mockYearlyStats.reduce((sum, month) => sum + (month.completed || 0), 0);
  
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6 bg-white">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-gray-900 font-bold text-2xl">進捗ダッシュボード</Text>
              <Text className="text-gray-600 text-sm">あなたの学習統計を見てみましょう</Text>
            </View>
            <TouchableOpacity className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center">
              <Ionicons name="calendar" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Period Selector */}
        <View className="px-6 py-4">
          <View className="flex-row bg-gray-200 rounded-lg p-1">
            {(['week', 'month', 'year'] as const).map((period) => (
              <TouchableOpacity
                key={period}
                className={`flex-1 py-2 rounded-md ${
                  selectedPeriod === period ? 'bg-white shadow-sm' : ''
                }`}
                onPress={() => setSelectedPeriod(period)}
              >
                <Text className={`text-center font-medium ${
                  selectedPeriod === period ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {period === 'week' ? '今週' : period === 'month' ? '今月' : '今年'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Stats Overview */}
        <View className="px-6 py-4">
          <View className="bg-white rounded-2xl p-6 shadow-sm mb-4">
            <Text className="text-gray-900 font-bold text-lg mb-4">
              {selectedPeriod === 'week' ? '今週の成果' : 
               selectedPeriod === 'month' ? '今月の成果' : '今年の成果'}
            </Text>
            <View className="flex-row justify-between">
              {selectedPeriod === 'week' && (
                <>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-blue-600">{Math.round(totalMinutesThisWeek / 60 * 10) / 10}</Text>
                    <Text className="text-gray-600 text-sm">学習時間</Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-green-600">{completedDays}</Text>
                    <Text className="text-gray-600 text-sm">学習日数</Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-orange-600">{currentStreak}</Text>
                    <Text className="text-gray-600 text-sm">連続日数</Text>
                  </View>
                </>
              )}
              {selectedPeriod === 'month' && (
                <>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-blue-600">{Math.round(totalMinutesThisMonth / 60 * 10) / 10}</Text>
                    <Text className="text-gray-600 text-sm">学習時間</Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-green-600">{mockMonthlyStats.length}</Text>
                    <Text className="text-gray-600 text-sm">学習週数</Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-orange-600">{Math.round(totalMinutesThisMonth / mockMonthlyStats.length / 60 * 10) / 10}</Text>
                    <Text className="text-gray-600 text-sm">週平均時間</Text>
                  </View>
                </>
              )}
              {selectedPeriod === 'year' && (
                <>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-blue-600">{Math.round(totalMinutesThisYear / 60 * 10) / 10}</Text>
                    <Text className="text-gray-600 text-sm">学習時間</Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-green-600">{completedGoalsThisYear}</Text>
                    <Text className="text-gray-600 text-sm">達成目標</Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-3xl font-bold text-orange-600">{totalGoalsThisYear}</Text>
                    <Text className="text-gray-600 text-sm">総目標数</Text>
                  </View>
                </>
              )}
            </View>
          </View>
        </View>

        {/* Period-specific Progress */}
        <View className="px-6 py-4">
          <Text className="text-gray-900 font-bold text-xl mb-4">
            {selectedPeriod === 'week' ? '今週の進捗' : 
             selectedPeriod === 'month' ? '今月の進捗' : '今年の進捗'}
          </Text>
          
          {selectedPeriod === 'week' && (
            <View className="bg-white rounded-2xl p-6 shadow-sm mb-4">
              <View className="flex-row justify-between mb-4">
                {mockWeeklyStats.map((day, index) => (
                  <View key={index} className="items-center">
                    <View className={`w-10 h-10 rounded-full items-center justify-center mb-2 ${
                      day.completed ? 'bg-green-500' : 'bg-gray-200'
                    }`}>
                      <Text className={`font-semibold ${
                        day.completed ? 'text-white' : 'text-gray-500'
                      }`}>
                        {day.day}
                      </Text>
                    </View>
                    <Text className="text-xs text-gray-600">{day.minutes}m</Text>
                  </View>
                ))}
              </View>
              <View className="w-full h-2 bg-gray-200 rounded-full">
                <View 
                  className="h-2 bg-green-500 rounded-full"
                  style={{ width: `${(completedDays / 7) * 100}%` }}
                />
              </View>
              <Text className="text-center text-gray-600 text-sm mt-2">
                {completedDays}/7 日達成 ({Math.round((completedDays / 7) * 100)}%)
              </Text>
            </View>
          )}

          {selectedPeriod === 'month' && (
            <View className="bg-white rounded-2xl p-6 shadow-sm mb-4">
              {mockMonthlyStats.map((week, index) => (
                <View key={index} className={`mb-4 ${index === mockMonthlyStats.length - 1 ? '' : 'border-b border-gray-100 pb-4'}`}>
                  <View className="flex-row justify-between items-center mb-2">
                    <Text className="text-gray-900 font-medium">{week.week}</Text>
                    <Text className="text-blue-600 font-semibold">{Math.round(week.totalMinutes / 60 * 10) / 10}h</Text>
                  </View>
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-xs text-gray-500">平均 {week.averageDaily}分/日</Text>
                    <Text className="text-xs text-gray-500">{week.daysStudied}/7日学習</Text>
                  </View>
                  <View className="w-full h-1.5 bg-gray-200 rounded-full">
                    <View 
                      className="h-1.5 bg-blue-500 rounded-full"
                      style={{ width: `${(week.daysStudied / 7) * 100}%` }}
                    />
                  </View>
                </View>
              ))}
            </View>
          )}

          {selectedPeriod === 'year' && (
            <View className="bg-white rounded-2xl p-6 shadow-sm mb-4">
              {mockYearlyStats.map((month, index) => (
                <View key={index} className="mb-4">
                  <View className="bg-gray-50 rounded-lg p-4 flex-row justify-between items-center">
                    <View className="flex-1">
                      <Text className="text-gray-900 font-medium mb-1">{month.month}</Text>
                      <Text className="text-xs text-gray-500">{month.completed}/{month.goals} 目標達成</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-blue-600 font-semibold text-lg">{Math.round(month.totalMinutes / 60)}h</Text>
                      <View className="w-16 h-1 bg-gray-200 rounded-full mt-1">
                        <View 
                          className="h-1 bg-green-500 rounded-full"
                          style={{ width: `${month.goals > 0 ? (month.completed / month.goals) * 100 : 0}%` }}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Study Heatmap */}
        <View className="px-6 py-4">
          <Text className="text-gray-900 font-bold text-xl mb-4">学習ヒートマップ</Text>
          <View className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600 text-xs">過去12週間</Text>
              <Text className="text-gray-600 text-xs">Less ←→ More</Text>
            </View>
            <View className="flex-row">
              {heatmapData.map((week, weekIndex) => (
                <View key={weekIndex} className="mr-1">
                  {week.map((day, dayIndex) => (
                    <View
                      key={`${weekIndex}-${dayIndex}`}
                      className="mb-1 rounded-sm"
                      style={{
                        width: heatmapCellSize * 0.8,
                        height: heatmapCellSize * 0.8,
                        backgroundColor: getHeatmapColor(day.level),
                      }}
                    />
                  ))}
                </View>
              ))}
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-gray-500 text-xs">12週前</Text>
              <Text className="text-gray-500 text-xs">今週</Text>
            </View>
          </View>
        </View>

        {/* Achievement Badges */}
        <View className="px-6 py-4 pb-8">
          <Text className="text-gray-900 font-bold text-xl mb-4">達成バッジ</Text>
          <View className="bg-white rounded-2xl p-6 shadow-sm">
            <View className="flex-row flex-wrap">
              {mockBadges.map((badge, index) => (
                <View key={badge.id} className={`w-1/3 items-center mb-4 ${
                  index % 3 !== 2 ? 'pr-2' : ''
                }`}>
                  <View className={`w-16 h-16 rounded-full items-center justify-center mb-2 ${
                    badge.earned ? '' : 'opacity-30'
                  }`} style={{ backgroundColor: badge.color + '20' }}>
                    <Ionicons 
                      name={badge.icon as any} 
                      size={24} 
                      color={badge.earned ? badge.color : '#9CA3AF'} 
                    />
                  </View>
                  <Text className={`text-xs text-center font-medium ${
                    badge.earned ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {badge.title}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}