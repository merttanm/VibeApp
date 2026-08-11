import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './DiscoverScreen.styles';

export default function DiscoverScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover</Text>
      <Text style={styles.subtitle}>
        Find your vibe.
      </Text>
    </View>
  );
}
