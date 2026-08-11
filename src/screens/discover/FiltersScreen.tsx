import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './FiltersScreen.styles';

export default function FiltersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover filters</Text>
      <Text style={styles.subtitle}>
        Customize the people and vibes you want to discover.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Distance</Text>
        <Text style={styles.value}>25 km</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Age range</Text>
        <Text style={styles.value}>22 - 35</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Interests</Text>
        <Text style={styles.value}>Music · Travel · Fitness</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Apply filters</Text>
      </TouchableOpacity>
    </View>
  );
}
