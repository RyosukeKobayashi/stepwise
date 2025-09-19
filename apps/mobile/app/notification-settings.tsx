import { ScrollView, View, Text, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

interface NotificationSettings {
  dailyReminders: boolean;
  weeklyReports: boolean;
  achievementAlerts: boolean;
  studyTips: boolean;
  breakReminders: boolean;
  goalDeadlines: boolean;
  reminderTime: string;
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
}

const initialSettings: NotificationSettings = {
  dailyReminders: true,
  weeklyReports: true,
  achievementAlerts: true,
  studyTips: false,
  breakReminders: true,
  goalDeadlines: true,
  reminderTime: '19:00',
  quietHours: {
    enabled: false,
    start: '22:00',
    end: '08:00',
  },
};

const timeOptions = [
  { label: '朝 (8:00)', value: '08:00' },
  { label: '昼 (12:00)', value: '12:00' },
  { label: '夕方 (18:00)', value: '18:00' },
  { label: '夜 (20:00)', value: '20:00' },
];

export default function NotificationSettingsScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState<NotificationSettings>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  
  const updateSetting = (key: keyof NotificationSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };
  
  const updateQuietHours = (key: keyof NotificationSettings['quietHours'], value: any) => {
    setSettings(prev => ({
      ...prev,
      quietHours: { ...prev.quietHours, [key]: value }
    }));
  };
  
  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // API call to save notification settings
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert(
        '保存完了',
        '通知設定が保存されました',
        [{ text: 'OK' }]
      );
    } catch {
      Alert.alert('エラー', '設定の保存に失敗しました');
    } finally {
      setIsSaving(false);
    }
  };
  
  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    value, 
    onToggle 
  }: { 
    icon: string; 
    title: string; 
    subtitle?: string; 
    value: boolean;
    onToggle: (value: boolean) => void;
  }) => (
    <View className="bg-white border border-gray-200 rounded-lg p-4 mb-3">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center mr-3">
            <Ionicons name={icon as any} size={20} color="#3B82F6" />
          </View>
          <View className="flex-1">
            <Text className="text-gray-900 font-medium">{title}</Text>
            {subtitle && <Text className="text-gray-600 text-sm mt-1">{subtitle}</Text>}
          </View>
        </View>
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#E5E7EB', true: '#3B82F6' }}
          thumbColor={value ? '#FFFFFF' : '#F3F4F6'}
        />
      </View>
    </View>
  );
  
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
            <Text className="text-gray-900 font-bold text-lg">通知設定</Text>
            <TouchableOpacity 
              className={`px-4 py-2 rounded-lg ${
                isSaving ? 'bg-gray-300' : 'bg-blue-500'
              }`}
              onPress={handleSave}
              disabled={isSaving}
            >
              <Text className="text-white font-semibold">
                {isSaving ? '保存中...' : '保存'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-6 py-4">
          {/* Study Reminders */}
          <View className="mb-6">
            <Text className="text-gray-900 font-bold text-lg mb-4">学習リマインダー</Text>
            
            <SettingItem
              icon="alarm"
              title="毎日のリマインダー"
              subtitle="設定した時間に学習を通知"
              value={settings.dailyReminders}
              onToggle={(value) => updateSetting('dailyReminders', value)}
            />
            
            <SettingItem
              icon="hourglass"
              title="休憩リマインダー"
              subtitle="長時間学習時の休憩を提案"
              value={settings.breakReminders}
              onToggle={(value) => updateSetting('breakReminders', value)}
            />
            
            <SettingItem
              icon="flag"
              title="目標期限通知"
              subtitle="目標の期限が近づいたときに通知"
              value={settings.goalDeadlines}
              onToggle={(value) => updateSetting('goalDeadlines', value)}
            />
          </View>

          {/* Progress & Achievements */}
          <View className="mb-6">
            <Text className="text-gray-900 font-bold text-lg mb-4">進捗・達成</Text>
            
            <SettingItem
              icon="bar-chart"
              title="週次レポート"
              subtitle="毎週の学習結果をサマリーで通知"
              value={settings.weeklyReports}
              onToggle={(value) => updateSetting('weeklyReports', value)}
            />
            
            <SettingItem
              icon="trophy"
              title="達成通知"
              subtitle="バッジや目標達成時にお祝いメッセージ"
              value={settings.achievementAlerts}
              onToggle={(value) => updateSetting('achievementAlerts', value)}
            />
          </View>

          {/* Tips & Suggestions */}
          <View className="mb-6">
            <Text className="text-gray-900 font-bold text-lg mb-4">ティップス・提案</Text>
            
            <SettingItem
              icon="bulb"
              title="学習ティップス"
              subtitle="AIコーチからの学習アドバイス"
              value={settings.studyTips}
              onToggle={(value) => updateSetting('studyTips', value)}
            />
          </View>

          {/* Reminder Time */}
          {settings.dailyReminders && (
            <View className="mb-6">
              <Text className="text-gray-900 font-bold text-lg mb-4">リマインダー時間</Text>
              <View className="bg-white border border-gray-200 rounded-lg p-4">
                <Text className="text-gray-600 text-sm mb-3">毎日のリマインダー時間を選択</Text>
                <View className="flex-row flex-wrap">
                  {timeOptions.map((option) => (
                    <TouchableOpacity
                      key={option.value}
                      className={`px-4 py-2 rounded-lg mr-3 mb-2 ${
                        settings.reminderTime === option.value
                          ? 'bg-blue-500'
                          : 'bg-gray-100'
                      }`}
                      onPress={() => updateSetting('reminderTime', option.value)}
                    >
                      <Text className={`font-medium ${
                        settings.reminderTime === option.value
                          ? 'text-white'
                          : 'text-gray-700'
                      }`}>
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}

          {/* Quiet Hours */}
          <View className="mb-8">
            <Text className="text-gray-900 font-bold text-lg mb-4">おやすみ時間</Text>
            
            <View className="bg-white border border-gray-200 rounded-lg p-4">
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-1">
                  <Text className="text-gray-900 font-medium">おやすみ時間を設定</Text>
                  <Text className="text-gray-600 text-sm mt-1">指定した時間帯は通知を停止</Text>
                </View>
                <Switch
                  value={settings.quietHours.enabled}
                  onValueChange={(value) => updateQuietHours('enabled', value)}
                  trackColor={{ false: '#E5E7EB', true: '#3B82F6' }}
                  thumbColor={settings.quietHours.enabled ? '#FFFFFF' : '#F3F4F6'}
                />
              </View>
              
              {settings.quietHours.enabled && (
                <View className="flex-row justify-between">
                  <View className="flex-1 mr-2">
                    <Text className="text-gray-600 text-sm mb-2">開始時刻</Text>
                    <TouchableOpacity className="bg-gray-100 rounded-lg p-3">
                      <Text className="text-gray-900 font-medium text-center">{settings.quietHours.start}</Text>
                    </TouchableOpacity>
                  </View>
                  <View className="flex-1 ml-2">
                    <Text className="text-gray-600 text-sm mb-2">終了時刻</Text>
                    <TouchableOpacity className="bg-gray-100 rounded-lg p-3">
                      <Text className="text-gray-900 font-medium text-center">{settings.quietHours.end}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}