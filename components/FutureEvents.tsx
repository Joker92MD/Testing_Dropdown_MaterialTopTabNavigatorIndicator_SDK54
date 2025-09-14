import React from 'react';
import { View, FlatList } from 'react-native';
import BuggyEventCard from './BuggyEventCard';

const DUMMY_EVENTS = [
  { id: '1', title: 'Event #1' },
  { id: '2', title: 'Event #2' },
  { id: '3', title: 'Event #3' },
  { id: '4', title: 'Event #4' },
  { id: '5', title: 'Event #5' },
];

const renderSeparator = () => <View style={{ height: 16 }} />;

export default function FutureEvents() {
  return (
    <View className="flex-1 bg-slate-900 p-4">
      <FlatList
        data={DUMMY_EVENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BuggyEventCard title={item.title} />}
        ItemSeparatorComponent={renderSeparator}
      />
    </View>
  );
}