import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Modal, Pressable, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type MenuPosition = {
  top: number;
  left: number | 'auto';
  right: number | 'auto';
};

export default function BuggyEventCard({ title }: { title: string }) {
  const [menuVisible, setMenuVisible] = useState(false);
  const triggerRef = useRef<View>(null);
  const [menuPosition, setMenuPosition] = useState<MenuPosition>({ top: 0, left: 0, right: 'auto' });

  const onTriggerPress = () => {
    triggerRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
      const screenWidth = Dimensions.get('window').width;
      const top = y + height + 5;
      const right = screenWidth - x - width;
      setMenuPosition({ top, left: 'auto', right });
    });
    setMenuVisible(true);
  };

  return (
    <View className="bg-slate-700 p-4 rounded-lg flex-row items-center justify-between">
      <Text className="text-white text-lg">{title}</Text>

      <View ref={triggerRef} collapsable={false}>
        <TouchableOpacity onPress={onTriggerPress}>
          <Ionicons name="ellipsis-vertical" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <Modal
        transparent={true}
        visible={menuVisible}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={() => setMenuVisible(false)}>
          <View
            style={{ top: menuPosition.top, right: menuPosition.right, left: menuPosition.left }}
            className="absolute bg-slate-800 rounded-md shadow-lg w-48 p-1 border border-slate-600"
          >
            <Pressable>
              <Text className="text-slate-200 p-3">Action 1</Text>
            </Pressable>
            <Pressable>
              <Text className="text-slate-200 p-3">Action 2</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}