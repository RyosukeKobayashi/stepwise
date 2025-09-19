import { ScrollView, View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef, useEffect } from 'react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Mock initial messages
const initialMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'こんにちは！私はStepwiseのAIコーチです。あなたの学習をサポートします。今日は何を学習したいですか？',
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
  },
];

const quickActions = [
  { id: '1', text: '今日の学習プランを教えて', icon: 'calendar' },
  { id: '2', text: 'モチベーションを上げたい', icon: 'flame' },
  { id: '3', text: '学習方法のアドバイスが欲しい', icon: 'bulb' },
  { id: '4', text: '進捗をレビューしたい', icon: 'trending-up' },
];

const formatTime = (date: Date) => {
  return date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
};

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        '素晴らしい質問ですね！それについて詳しく説明します。',
        'あなたの学習スタイルを考えると、このアプローチがおすすめです。',
        '進捗がとても良いですね！この調子で続けていきましょう。',
        'こんな方法はいかがでしょうか？まずは小さなステップから始めてみましょう。',
      ];
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (action: typeof quickActions[0]) => {
    sendMessage(action.text);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View className="px-6 pt-4 pb-4 bg-white border-b border-gray-200">
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-blue-500 rounded-full items-center justify-center mr-3">
              <Ionicons name="chatbubble" size={20} color="white" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-900 font-bold text-lg">AIコーチ</Text>
              <Text className="text-gray-600 text-sm">あなたの学習をサポートします</Text>
            </View>
            <View className="w-3 h-3 bg-green-500 rounded-full" />
          </View>
        </View>

        {/* Chat Messages */}
        <ScrollView 
          ref={scrollViewRef}
          className="flex-1 px-4 py-4"
          showsVerticalScrollIndicator={false}
        >
          {messages.map((message) => (
            <View key={message.id} className={`mb-4 ${
              message.role === 'user' ? 'items-end' : 'items-start'
            }`}>
              <View className={`max-w-xs rounded-2xl px-4 py-3 ${
                message.role === 'user' 
                  ? 'bg-blue-500 rounded-br-md' 
                  : 'bg-white rounded-bl-md shadow-sm'
              }`}>
                <Text className={`text-sm ${
                  message.role === 'user' ? 'text-white' : 'text-gray-900'
                }`}>
                  {message.content}
                </Text>
              </View>
              <Text className="text-xs text-gray-500 mt-1 px-2">
                {formatTime(message.timestamp)}
              </Text>
            </View>
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <View className="items-start mb-4">
              <View className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                <View className="flex-row">
                  <View className="w-2 h-2 bg-gray-400 rounded-full mr-1 animate-pulse" />
                  <View className="w-2 h-2 bg-gray-400 rounded-full mr-1 animate-pulse" />
                  <View className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <View className="px-4 py-2">
            <Text className="text-gray-600 text-sm mb-3">よくある質問:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row">
                {quickActions.map((action) => (
                  <TouchableOpacity
                    key={action.id}
                    className="bg-white rounded-full px-4 py-2 mr-3 shadow-sm border border-gray-200"
                    onPress={() => handleQuickAction(action)}
                  >
                    <View className="flex-row items-center">
                      <Ionicons name={action.icon as any} size={16} color="#6B7280" />
                      <Text className="text-gray-700 text-sm ml-2">{action.text}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        )}

        {/* Input Area */}
        <View className="px-4 py-4 bg-white border-t border-gray-200">
          <View className="flex-row items-center">
            <TextInput
              className="flex-1 bg-gray-100 rounded-full px-4 py-3 mr-3"
              placeholder="メッセージを入力..."
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              className={`w-12 h-12 rounded-full items-center justify-center ${
                inputText.trim() ? 'bg-blue-500' : 'bg-gray-300'
              }`}
              onPress={() => sendMessage(inputText)}
              disabled={!inputText.trim() || isTyping}
            >
              <Ionicons 
                name="send" 
                size={20} 
                color={inputText.trim() ? 'white' : '#9CA3AF'} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}