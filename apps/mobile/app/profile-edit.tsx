import { ScrollView, View, Text, TouchableOpacity, TextInput, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

interface UserProfile {
  name: string;
  email: string;
  bio: string;
  avatar: string;
}

const mockProfile: UserProfile = {
  name: 'Akira Tanaka',
  email: 'akira.tanaka@example.com',
  bio: 'プログラミングと語学学習に情熱を注いでいます',
  avatar: '',
};

export default function ProfileEditScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile>(mockProfile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!profile.name.trim()) {
      newErrors.name = '名前を入力してください';
    }
    
    if (!profile.email.trim()) {
      newErrors.email = 'メールアドレスを入力してください';
    } else if (!/\S+@\S+\.\S+/.test(profile.email)) {
      newErrors.email = '有効なメールアドレスを入力してください';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }
    
    setIsSaving(true);
    
    try {
      // API call to update profile
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      Alert.alert(
        '保存完了',
        'プロフィールが更新されました',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch {
      Alert.alert('エラー', 'プロフィールの更新に失敗しました');
    } finally {
      setIsSaving(false);
    }
  };
  
  const handleAvatarChange = () => {
    Alert.alert(
      'プロフィール画像',
      'プロフィール画像を変更しますか？',
      [
        { text: 'キャンセル', style: 'cancel' },
        { text: 'カメラ', onPress: () => console.log('Camera') },
        { text: 'ギャラリー', onPress: () => console.log('Gallery') },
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
            <Text className="text-gray-900 font-bold text-lg">プロフィール編集</Text>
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
          {/* Avatar */}
          <View className="items-center mb-8">
            <TouchableOpacity 
              className="w-24 h-24 bg-blue-500 rounded-full items-center justify-center mb-3"
              onPress={handleAvatarChange}
            >
              {profile.avatar ? (
                <Image source={{ uri: profile.avatar }} className="w-24 h-24 rounded-full" />
              ) : (
                <Text className="text-white font-bold text-2xl">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity onPress={handleAvatarChange}>
              <Text className="text-blue-600 font-medium">プロフィール画像を変更</Text>
            </TouchableOpacity>
          </View>

          {/* Name */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">名前 *</Text>
            <TextInput
              className={`bg-white border ${
                errors.name ? 'border-red-300' : 'border-gray-200'
              } rounded-lg px-4 py-3`}
              placeholder="お名前を入力してください"
              value={profile.name}
              onChangeText={(text) => {
                setProfile(prev => ({ ...prev, name: text }));
                if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
              }}
            />
            {errors.name && <Text className="text-red-500 text-sm mt-1">{errors.name}</Text>}
          </View>

          {/* Email */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">メールアドレス *</Text>
            <TextInput
              className={`bg-white border ${
                errors.email ? 'border-red-300' : 'border-gray-200'
              } rounded-lg px-4 py-3`}
              placeholder="メールアドレスを入力してください"
              value={profile.email}
              onChangeText={(text) => {
                setProfile(prev => ({ ...prev, email: text }));
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
              }}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email && <Text className="text-red-500 text-sm mt-1">{errors.email}</Text>}
          </View>

          {/* Bio */}
          <View className="mb-6">
            <Text className="text-gray-900 font-semibold mb-3">自己紹介 (任意)</Text>
            <TextInput
              className="bg-white border border-gray-200 rounded-lg px-4 py-3"
              placeholder="自己紹介を入力してください"
              value={profile.bio}
              onChangeText={(text) => setProfile(prev => ({ ...prev, bio: text }))}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Account Actions */}
          <View className="mb-8">
            <Text className="text-gray-900 font-semibold mb-4">アカウント操作</Text>
            
            <TouchableOpacity className="bg-white border border-gray-200 rounded-lg p-4 mb-3">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="lock-closed" size={20} color="#6B7280" />
                  <Text className="text-gray-900 font-medium ml-3">パスワード変更</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className="bg-white border border-gray-200 rounded-lg p-4"
              onPress={() => router.push('/privacy-settings')}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="shield-checkmark" size={20} color="#6B7280" />
                  <Text className="text-gray-900 font-medium ml-3">プライバシー設定</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}