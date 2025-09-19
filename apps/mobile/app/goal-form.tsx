import { ScrollView, View, Text, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

type GoalCategory = 'programming' | 'language' | 'certification' | 'academic' | 'skill' | 'other';

interface GoalFormData {
  title: string;
  description: string;
  category: GoalCategory;
  target_date: string;
  target_hours: number;
  metadata: {
    difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
    tags?: string[];
    notes?: string;
  };
}

const categories = [
  { id: 'programming', label: 'プログラミング', icon: 'code', color: '#3B82F6' },
  { id: 'language', label: '語学', icon: 'globe', color: '#22C55E' },
  { id: 'certification', label: '資格', icon: 'ribbon', color: '#8B5CF6' },
  { id: 'academic', label: '学習', icon: 'school', color: '#F59E0B' },
  { id: 'skill', label: 'スキル', icon: 'bulb', color: '#EF4444' },
  { id: 'other', label: 'その他', icon: 'ellipsis-horizontal', color: '#6B7280' },
];

const difficultyLevels = [
  { id: 'beginner', label: '初級', color: '#22C55E' },
  { id: 'intermediate', label: '中級', color: '#F59E0B' },
  { id: 'advanced', label: '上級', color: '#EF4444' },
];

export default function GoalFormScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState<GoalFormData>({
    title: '',
    description: '',
    category: 'other',
    target_date: '',
    target_hours: 50,
    metadata: {
      difficulty_level: 'beginner',
      tags: [],
      notes: '',
    },
  });
  
  // const [showDatePicker, setShowDatePicker] = useState(false); // TODO: Implement date picker
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'タイトルを入力してください';
    }
    
    if (formData.target_hours < 1 || formData.target_hours > 1000) {
      newErrors.target_hours = '目標時間は1から1000時間の間で入力してください';
    }
    
    if (formData.target_date) {
      const targetDate = new Date(formData.target_date);
      const today = new Date();
      if (targetDate <= today) {
        newErrors.target_date = '目標日は今日より後の日付を選択してください';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }
    
    try {
      // API call to create/update goal
      console.log('Saving goal:', formData);
      
      Alert.alert(
        '成功',
        '目標が保存されました！',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch {
      Alert.alert('エラー', '目標の保存に失敗しました。');
    }
  };
  
  const generateTargetDate = (weeks: number) => {
    const date = new Date();
    date.setDate(date.getDate() + weeks * 7);
    return date.toISOString().split('T')[0];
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
              <Ionicons name="close" size={20} color="#6B7280" />
            </TouchableOpacity>
            <Text className="text-gray-900 font-bold text-lg">新しい目標</Text>
            <TouchableOpacity 
              className="px-4 py-2 bg-blue-500 rounded-lg"
              onPress={handleSave}
            >
              <Text className="text-white font-semibold">保存</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-6 py-4">
          {/* Title */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">目標タイトル *</Text>
            <TextInput
              className={`bg-white border ${errors.title ? 'border-red-300' : 'border-gray-200'} rounded-lg px-4 py-3`}
              placeholder="例: JavaScript マスター"
              value={formData.title}
              onChangeText={(text) => {
                setFormData(prev => ({ ...prev, title: text }));
                if (errors.title) setErrors(prev => ({ ...prev, title: '' }));
              }}
            />
            {errors.title && <Text className="text-red-500 text-sm mt-1">{errors.title}</Text>}
          </View>

          {/* Category */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">カテゴリ *</Text>
            <View className="flex-row flex-wrap">
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  className={`flex-row items-center px-4 py-3 rounded-lg mr-3 mb-3 ${
                    formData.category === category.id ? 'bg-blue-100 border border-blue-300' : 'bg-white border border-gray-200'
                  }`}
                  onPress={() => setFormData(prev => ({ ...prev, category: category.id as GoalCategory }))}
                >
                  <Ionicons 
                    name={category.icon as any} 
                    size={20} 
                    color={formData.category === category.id ? '#3B82F6' : category.color} 
                  />
                  <Text className={`ml-2 font-medium ${
                    formData.category === category.id ? 'text-blue-700' : 'text-gray-700'
                  }`}>
                    {category.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Target Date */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">目標日 (任意)</Text>
            <View className="flex-row mb-3">
              {[4, 8, 12, 24].map((weeks) => (
                <TouchableOpacity
                  key={weeks}
                  className="bg-blue-100 px-3 py-2 rounded-lg mr-2"
                  onPress={() => setFormData(prev => ({ ...prev, target_date: generateTargetDate(weeks) }))}
                >
                  <Text className="text-blue-700 text-sm font-medium">{weeks}週間後</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              className={`bg-white border ${errors.target_date ? 'border-red-300' : 'border-gray-200'} rounded-lg px-4 py-3`}
              placeholder="YYYY-MM-DD または上のボタンで選択"
              value={formData.target_date}
              onChangeText={(text) => {
                setFormData(prev => ({ ...prev, target_date: text }));
                if (errors.target_date) setErrors(prev => ({ ...prev, target_date: '' }));
              }}
            />
            {errors.target_date && <Text className="text-red-500 text-sm mt-1">{errors.target_date}</Text>}
          </View>

          {/* Target Hours */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">目標学習時間</Text>
            <View className="flex-row items-center">
              <TextInput
                className={`bg-white border ${errors.target_hours ? 'border-red-300' : 'border-gray-200'} rounded-lg px-4 py-3 flex-1`}
                placeholder="50"
                value={formData.target_hours.toString()}
                keyboardType="numeric"
                onChangeText={(text) => {
                  const hours = parseInt(text) || 0;
                  setFormData(prev => ({ ...prev, target_hours: hours }));
                  if (errors.target_hours) setErrors(prev => ({ ...prev, target_hours: '' }));
                }}
              />
              <Text className="text-gray-600 ml-3 font-medium">時間</Text>
            </View>
            {errors.target_hours && <Text className="text-red-500 text-sm mt-1">{errors.target_hours}</Text>}
            <View className="flex-row mt-2">
              {[20, 50, 100, 200].map((hours) => (
                <TouchableOpacity
                  key={hours}
                  className="bg-gray-100 px-3 py-2 rounded-lg mr-2"
                  onPress={() => setFormData(prev => ({ ...prev, target_hours: hours }))}
                >
                  <Text className="text-gray-700 text-sm">{hours}h</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Difficulty Level */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">難易度</Text>
            <View className="flex-row">
              {difficultyLevels.map((level) => (
                <TouchableOpacity
                  key={level.id}
                  className={`px-4 py-3 rounded-lg mr-3 ${
                    formData.metadata.difficulty_level === level.id ? 'bg-blue-100 border border-blue-300' : 'bg-white border border-gray-200'
                  }`}
                  onPress={() => setFormData(prev => ({
                    ...prev,
                    metadata: { ...prev.metadata, difficulty_level: level.id as any }
                  }))}
                >
                  <Text className={`font-medium ${
                    formData.metadata.difficulty_level === level.id ? 'text-blue-700' : 'text-gray-700'
                  }`}>
                    {level.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Description */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">詳細説明 (任意)</Text>
            <TextInput
              className="bg-white border border-gray-200 rounded-lg px-4 py-3"
              placeholder="この目標について詳しく説明してください..."
              value={formData.description}
              onChangeText={(text) => setFormData(prev => ({ ...prev, description: text }))}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Notes */}
          <View className="mb-8">
            <Text className="text-gray-900 font-semibold mb-3">メモ (任意)</Text>
            <TextInput
              className="bg-white border border-gray-200 rounded-lg px-4 py-3"
              placeholder="学習のコツ、参考資料など..."
              value={formData.metadata.notes}
              onChangeText={(text) => setFormData(prev => ({
                ...prev,
                metadata: { ...prev.metadata, notes: text }
              }))}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}