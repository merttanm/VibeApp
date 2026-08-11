import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type WelcomeScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

const WelcomeScreen = ({ navigation }: WelcomeScreenProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>VIBE</Text>

        <Text style={styles.title}>
          Meet people who match your vibe.
        </Text>

        <Text style={styles.subtitle}>
          Discover people through shared interests,
          activities and real connections.
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.primaryButtonText}>
            Create account
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.secondaryButtonText}>
            I already have an account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B0F',
    paddingHorizontal: 24,
    paddingVertical: 32,
    justifyContent: 'space-between',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 7,
    marginBottom: 42,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 42,
    lineHeight: 48,
    fontWeight: '800',
    marginBottom: 20,
  },

  subtitle: {
    color: '#92929D',
    fontSize: 17,
    lineHeight: 26,
    maxWidth: 360,
  },

  actions: {
    paddingBottom: 12,
  },

  primaryButton: {
    height: 58,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  primaryButtonText: {
    color: '#0B0B0F',
    fontSize: 16,
    fontWeight: '700',
  },

  secondaryButton: {
    height: 58,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#303039',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WelcomeScreen;
