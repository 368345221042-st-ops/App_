import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import SONGS from '../Data/songs';
import styles from '../styles/AppStyle'; 

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎵 รายการเพลง</Text>

      {SONGS.map((song) => (
        <TouchableOpacity
          key={song.id}
          style={[styles.item, { borderLeftColor: song.color }]}
          onPress={() => navigation.navigate('Player', { id: song.id })}
        >
          <Text style={styles.emoji}>{song.emoji}</Text>
          <View style={styles.info}>
            <Text style={styles.songTitle}>{song.title}</Text>
            <Text style={styles.artist}>{song.artist}</Text>
          </View>
          <Text style={styles.playIcon}>▶</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}