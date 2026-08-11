import React from 'react';
import { Text, View } from 'react-native';
import { placeholderStyles as styles } from '../shared/placeholderScreen.styles';

export default function ConversationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chats</Text>
    </View>
  );
}
