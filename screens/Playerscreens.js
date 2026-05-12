import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import SONGS from '../Data/songs';
import styles from '../styles/AppStyle'; 

export default function PlayerScreen({ route, navigation }) {
  const { id } = route.params;
  const song = SONGS.find(s => s.id === id);

  // ── State ──────────────────────────────────────────────────
  const [sound, setSound] = useState(null);
  const [isPlaying, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  // ── โหลดเพลงเมื่อหน้าเปิด ─────────────────────────────────
  useEffect(() => {
    let isMounted = true;

    async function loadAudio() {
      try {
        const { sound: newSound } = await Audio.Sound.createAsync(
          song.audio,
          { shouldPlay: true }, // ให้เริ่มเล่นทันทีที่โหลดเสร็จ
          onPlaybackUpdate
        );
        if (isMounted) {
          setSound(newSound);
          setPlaying(true);
        }
      } catch (error) {
        console.log("Error loading audio:", error);
      }
    }

    loadAudio();

    // Cleanup — หยุดเพลงและคืน Memory เมื่อออกจากหน้า
    return () => {
      isMounted = false;
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [id]); // โหลดใหม่ถ้า id เปลี่ยน

  // ── อัปเดตตำแหน่งขณะเล่น ──────────────────────────────────
  const onPlaybackUpdate = (status) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis);
      setPlaying(status.isPlaying);
      
      // ถ้าเพลงจบ ให้หยุดเล่น
      if (status.didJustFinish) {
        setPlaying(false);
      }
    }
  };

  // ── เล่น / หยุด ────────────────────────────────────────────
  const togglePlay = async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
  };

  // ── แปลง ms → นาที:วินาที ─────────────────────────────────
  const formatTime = (ms) => {
    if (!ms) return '0:00';
    const sec = Math.floor(ms / 1000);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // ── Progress bar ───────────────────────────────────────────
  const progress = duration > 0 ? position / duration : 0;

  // ป้องกัน Error ถ้าหาเพลงไม่เจอ
  if (!song) return <View style={styles.screen}><Text>ไม่พบข้อมูลเพลง</Text></View>;

  return (
    <View style={styles.screen}>
      {/* Artwork */}
      <View style={[styles.artwork, { backgroundColor: song.color }]}>
        <Text style={styles.artworkEmoji}>{song.emoji}</Text> 
      </View>

      {/* ชื่อเพลงและศิลปิน (เติมข้อมูลจากตัวแปร song) */}
      <Text style={styles.title}>{song.title}</Text>
      <Text style={styles.artist}>{song.artist}</Text>

      {/* Progress Bar */}
      <View style={styles.progressWrap}>
        <View style={styles.progressBg}>
          <View
            style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: song.color }]}
          />
        </View>
        <View style={styles.timeRow}>
          <Text style={styles.time}>{formatTime(position)}</Text>
          <Text style={styles.time}>{formatTime(duration)}</Text>
        </View>
      </View>

      {/* ปุ่มเล่น/หยุด */}
      <TouchableOpacity
        style={[styles.playBtn, { backgroundColor: song.color }]}
        onPress={togglePlay}>
        <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶️'}</Text>
      </TouchableOpacity>

      {/* ปุ่มกลับ */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => {
          if (sound) sound.unloadAsync();
          navigation.goBack();
        }}>
        <Text style={styles.backText}>← กลับหน้าหลัก</Text>
      </TouchableOpacity>
    </View>
  );
}