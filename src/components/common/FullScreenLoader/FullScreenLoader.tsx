import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { colors } from '../../../theme';
import { styles } from './FullScreenLoader.styles';

type FullScreenLoaderProps = {
  label?: string;
};

export function FullScreenLoader({
  label = 'Preparing Vibe',
}: FullScreenLoaderProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.textPrimary} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
