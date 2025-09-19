import { ScrollView, View, Text, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

interface UserProfile {
  name: string;
  email: string;
  memberSince: string;
  totalStudyHours: number;
  completedGoals: number;
  currentStreak: number;
}


// Mock user data
const mockProfile: UserProfile = {
  name: 'Akira Tanaka',
  email: 'akira.tanaka@example.com',
  memberSince: '2024-01-15',
  totalStudyHours: 127.5,
  completedGoals: 8,
  currentStreak: 14,
};


export default function ProfileScreen() {
  const router = useRouter();
  const [profile] = useState<UserProfile>(mockProfile);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'ログアウト',
      '本当にログアウトしますか？',
      [
        { text: 'キャンセル', style: 'cancel' },
        { text: 'ログアウト', style: 'destructive' },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'アカウント削除',
      'この操作は元に戻せません。本当にアカウントを削除しますか？',
      [
        { text: 'キャンセル', style: 'cancel' },
        { text: '削除', style: 'destructive' },
      ]
    );
  };

  const MenuSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View className="mb-6">
      <Text className="text-gray-600 font-semibold text-sm mb-3 px-2">{title}</Text>
      <View className="bg-white rounded-xl shadow-sm">
        {children}
      </View>
    </View>
  );

  const MenuItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightElement 
  }: { 
    icon: string; 
    title: string; 
    subtitle?: string; 
    onPress?: () => void;
    rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity 
      className="flex-row items-center px-4 py-4 border-b border-gray-100 last:border-b-0"
      onPress={onPress}
      disabled={!onPress}
    >
      <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3">
        <Ionicons name={icon as any} size={20} color="#6B7280" />
      </View>
      <View className="flex-1">
        <Text className="text-gray-900 font-medium">{title}</Text>
        {subtitle && <Text className="text-gray-600 text-sm mt-1">{subtitle}</Text>}
      </View>
      {rightElement || <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6 bg-white">
          <View className="items-center">
            <View className="w-24 h-24 bg-blue-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white font-bold text-2xl">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            <Text className="text-gray-900 font-bold text-xl">{profile.name}</Text>
            <Text className="text-gray-600 text-sm">{profile.email}</Text>
            <Text className="text-gray-500 text-xs mt-1">
              メンバー開始: {new Date(profile.memberSince).toLocaleDateString('ja-JP')}
            </Text>
          </View>
        </View>

        {/* Stats Cards */}
        <View className="px-6 py-4">
          <View className="flex-row justify-between">
            <View className="flex-1 bg-white rounded-xl p-4 mr-2 items-center shadow-sm">
              <Text className="text-2xl font-bold text-blue-600">{profile.totalStudyHours}</Text>
              <Text className="text-gray-600 text-xs">学習時間</Text>
            </View>
            <View className="flex-1 bg-white rounded-xl p-4 mx-1 items-center shadow-sm">
              <Text className="text-2xl font-bold text-green-600">{profile.completedGoals}</Text>
              <Text className="text-gray-600 text-xs">達成目標</Text>
            </View>
            <View className="flex-1 bg-white rounded-xl p-4 ml-2 items-center shadow-sm">
              <Text className="text-2xl font-bold text-orange-600">{profile.currentStreak}</Text>
              <Text className="text-gray-600 text-xs">連続日数</Text>
            </View>
          </View>
        </View>

        <View className="px-6">
          {/* Account Settings */}
          <MenuSection title="アカウント">
            <MenuItem 
              icon="person" 
              title="プロフィール編集" 
              subtitle="名前、メールアドレスの変更"
              onPress={() => router.push('/profile-edit')}
            />
            <MenuItem 
              icon="lock-closed" 
              title="パスワード変更" 
              onPress={() => console.log('Change password')}
            />
            <MenuItem 
              icon="shield-checkmark" 
              title="プライバシー設定" 
              onPress={() => router.push('/privacy-settings')}
            />
          </MenuSection>

          {/* Notifications */}
          <MenuSection title="通知設定">
            <MenuItem 
              icon="notifications" 
              title="通知設定" 
              subtitle="リマインダー、レポート、達成通知の詳細設定"
              onPress={() => router.push('/notification-settings')}
            />
          </MenuSection>

          {/* App Settings */}
          <MenuSection title="アプリ設定">
            <MenuItem 
              icon="moon" 
              title="ダークモード" 
              rightElement={
                <Switch
                  value={isDarkMode}
                  onValueChange={setIsDarkMode}
                />
              }
            />
            <MenuItem 
              icon="language" 
              title="言語設定" 
              subtitle="日本語"
              onPress={() => console.log('Language settings')}
            />
            <MenuItem 
              icon="download" 
              title="データのエクスポート" 
              subtitle="学習データをバックアップ"
              onPress={() => console.log('Export data')}
            />
          </MenuSection>

          {/* Support */}
          <MenuSection title="サポート">
            <MenuItem 
              icon="help-circle" 
              title="ヘルプセンター" 
              onPress={() => console.log('Help center')}
            />
            <MenuItem 
              icon="mail" 
              title="お問い合わせ" 
              onPress={() => console.log('Contact support')}
            />
            <MenuItem 
              icon="star" 
              title="アプリを評価" 
              onPress={() => console.log('Rate app')}
            />
            <MenuItem 
              icon="information-circle" 
              title="アプリについて" 
              subtitle="バージョン 1.0.0"
              onPress={() => console.log('About app')}
            />
          </MenuSection>

          {/* Danger Zone */}
          <MenuSection title="危険な操作">
            <MenuItem 
              icon="log-out" 
              title="ログアウト" 
              onPress={handleLogout}
            />
            <MenuItem 
              icon="trash" 
              title="アカウント削除" 
              subtitle="すべてのデータが失われます"
              onPress={handleDeleteAccount}
            />
          </MenuSection>
        </View>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}