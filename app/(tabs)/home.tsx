// app/(tabs)/home.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-white text-3xl font-bold">Home Screen</Text>
        <Text className="text-slate-400 text-center mt-2">
          First Screen Test.
        </Text>
      </View>
    </SafeAreaView>
  );
}