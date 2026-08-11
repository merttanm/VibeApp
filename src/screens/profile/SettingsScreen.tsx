import React from 'react';
import { Text, View } from 'react-native';
import { placeholderStyles as styles } from '../shared/placeholderScreen.styles';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
    </View>
  );
}
