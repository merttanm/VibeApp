import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '../../navigation/types';
import { styles } from './MatchDetailScreen.styles';

type Props = NativeStackScreenProps<MainStackParamList, 'MatchDetail'>;

export default function MatchDetailScreen({ navigation, route }: Props) {
  const conversationId = route.params.conversationId ?? route.params.matchId;

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>V</Text>
      </View>

      <Text style={styles.title}>It's a Vibe! 🎉</Text>

      <Text style={styles.subtitle}>
        You and this person liked each other.
        {'\n'}
        Start a conversation and see where the vibe goes.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Chat', { conversationId })}
      >
        <Text style={styles.buttonText}>Send a message</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.secondaryText}>Keep discovering</Text>
      </TouchableOpacity>
    </View>
  );
}
