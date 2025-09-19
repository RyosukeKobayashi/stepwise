import { ScrollView, View, Text, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

interface PrivacySettings {
  dataSharing: boolean;
  analytics: boolean;
  crashReports: boolean;
  marketingEmails: boolean;
  publicProfile: boolean;
  shareProgress: boolean;
}

const initialSettings: PrivacySettings = {
  dataSharing: false,
  analytics: true,
  crashReports: true,
  marketingEmails: false,
  publicProfile: false,
  shareProgress: false,
};

export default function PrivacySettingsScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState<PrivacySettings>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  
  const updateSetting = (key: keyof PrivacySettings, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };
  
  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // API call to save privacy settings
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert(
        '保存完了',
        'プライバシー設定が保存されました',
        [{ text: 'OK' }]
      );
    } catch {
      Alert.alert('エラー', '設定の保存に失敗しました');
    } finally {
      setIsSaving(false);
    }
  };
  
  const handleDataExport = () => {
    Alert.alert(
      'データエクスポート',
      'あなたの学習データをエクスポートします。メールで送信されます。',
      [
        { text: 'キャンセル', style: 'cancel' },
        { text: 'エクスポート', onPress: () => {
          Alert.alert('成功', 'データエクスポートを開始しました。メールで送信されます。');
        }},
      ]
    );
  };
  
  const handleDeleteAccount = () => {
    Alert.alert(
      'アカウント削除',
      'この操作は元に戻せません。すべての学習データ、目標、進捗が永久に削除されます。',
      [
        { text: 'キャンセル', style: 'cancel' },
        { text: '削除', style: 'destructive', onPress: () => {
          Alert.prompt(
            'アカウント削除の確認',
            '「削除」と入力して確認してください：',
            [
              { text: 'キャンセル', style: 'cancel' },
              { text: '実行', style: 'destructive', onPress: (text) => {
                if (text === '削除') {
                  Alert.alert('アカウント削除', 'アカウントが削除されました。');
                } else {
                  Alert.alert('エラー', '正しい確認メッセージを入力してください。');
                }
              }},
            ],
            'plain-text'
          );
        }},
      ]
    );
  };
  
  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    value, 
    onToggle,
    iconColor = '#3B82F6'
  }: { 
    icon: string; 
    title: string; 
    subtitle?: string; 
    value: boolean;
    onToggle: (value: boolean) => void;
    iconColor?: string;
  }) => (
    <View className="bg-white border border-gray-200 rounded-lg p-4 mb-3">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3">
            <Ionicons name={icon as any} size={20} color={iconColor} />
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
  
  const ActionItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress,
    iconColor = '#6B7280',
    textColor = 'text-gray-900',
    danger = false
  }: { 
    icon: string; 
    title: string; 
    subtitle?: string; 
    onPress: () => void;
    iconColor?: string;
    textColor?: string;
    danger?: boolean;
  }) => (
    <TouchableOpacity 
      className={`bg-white border ${
        danger ? 'border-red-200' : 'border-gray-200'
      } rounded-lg p-4 mb-3`}
      onPress={onPress}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className={`w-10 h-10 ${
            danger ? 'bg-red-100' : 'bg-gray-100'
          } rounded-full items-center justify-center mr-3`}>
            <Ionicons name={icon as any} size={20} color={iconColor} />
          </View>
          <View className="flex-1">
            <Text className={`${textColor} font-medium`}>{title}</Text>
            {subtitle && <Text className="text-gray-600 text-sm mt-1">{subtitle}</Text>}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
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
            <Text className="text-gray-900 font-bold text-lg">プライバシー設定</Text>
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
          {/* Data Sharing */}
          <View className="mb-6">
            <Text className="text-gray-900 font-bold text-lg mb-4">データ共有</Text>
            
            <SettingItem
              icon="share"
              title="データ共有"
              subtitle="学習データをサービス改善のために共有"
              value={settings.dataSharing}
              onToggle={(value) => updateSetting('dataSharing', value)}
            />
            
            <SettingItem
              icon="analytics"
              title="利用統計"
              subtitle="アプリの使用統計を送信して機能改善に協力"
              value={settings.analytics}
              onToggle={(value) => updateSetting('analytics', value)}
            />
            
            <SettingItem
              icon="bug"
              title="クラッシュレポート"
              subtitle="アプリのクラッシュ情報を自動送信"
              value={settings.crashReports}
              onToggle={(value) => updateSetting('crashReports', value)}
            />
          </View>

          {/* Profile & Social */}
          <View className="mb-6">
            <Text className="text-gray-900 font-bold text-lg mb-4">プロフィール・ソーシャル</Text>
            
            <SettingItem
              icon="person"
              title="公開プロフィール"
              subtitle="他のユーザーがあなたのプロフィールを見ることを許可"
              value={settings.publicProfile}
              onToggle={(value) => updateSetting('publicProfile', value)}
            />
            
            <SettingItem
              icon="trending-up"
              title="進捗共有"
              subtitle="学習進捗や達成状況を他のユーザーと共有"
              value={settings.shareProgress}
              onToggle={(value) => updateSetting('shareProgress', value)}
            />
          </View>

          {/* Marketing */}
          <View className="mb-6">
            <Text className="text-gray-900 font-bold text-lg mb-4">マーケティング</Text>
            
            <SettingItem
              icon="mail"
              title="マーケティングメール"
              subtitle="新機能やキャンペーン情報を受け取る"
              value={settings.marketingEmails}
              onToggle={(value) => updateSetting('marketingEmails', value)}
            />
          </View>

          {/* Data Management */}
          <View className="mb-6">
            <Text className="text-gray-900 font-bold text-lg mb-4">データ管理</Text>
            
            <ActionItem
              icon="download"
              title="データエクスポート"
              subtitle="あなたの学習データをダウンロード"
              onPress={handleDataExport}
            />
            
            <ActionItem
              icon="document-text"
              title="プライバシーポリシー"
              subtitle="データの収集と使用について"
              onPress={() => Alert.alert('プライバシーポリシー', 'ブラウザで開きます')}
            />
            
            <ActionItem
              icon="document-text"
              title="利用規約"
              subtitle="サービスの利用条件"
              onPress={() => Alert.alert('利用規約', 'ブラウザで開きます')}
            />
          </View>

          {/* Danger Zone */}
          <View className="mb-8">
            <Text className="text-red-600 font-bold text-lg mb-4">危険な操作</Text>
            
            <ActionItem
              icon="trash"
              title="アカウントを削除"
              subtitle="すべてのデータが永久に削除されます"
              onPress={handleDeleteAccount}
              iconColor="#EF4444"
              textColor="text-red-600"
              danger={true}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}