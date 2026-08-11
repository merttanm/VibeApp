import React from 'react';
import { Text, View } from 'react-native';
import { placeholderStyles as styles } from '../shared/placeholderScreen.styles';

export default function MatchesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Matches</Text>
    </View>
  );
}
