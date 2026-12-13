
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Switch,
  StyleSheet,
  ScrollView,
} from 'react-native';

const prayers = [
  { name: 'Fajr', enabled: false },
  { name: 'Dhuhr', enabled: true },
  { name: 'Asr', enabled: true },
  { name: 'Maghrib', enabled: true },
  { name: 'Isha', enabled: true },
];

export default function App() {
  const [settings, setSettings] = useState(prayers);
  const [volume, setVolume] = useState(4);

  const togglePrayer = (name) => {
    setSettings(old =>
      old.map(p =>
        p.name === name ? { ...p, enabled: !p.enabled } : p
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>SalahCast</Text>
        <Text style={styles.subtitle}>Your prayer. Your home. On time.</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Prayer notifications</Text>
          {settings.map(prayer => (
            <View style={styles.prayer} key={prayer.name}>
              <Text style={styles.prayerName}>{prayer.name}</Text>
              <Switch
                value={prayer.enabled}
                onValueChange={() => togglePrayer(prayer.name)}
                trackColor={{ false: '#444', true: '#26B99A' }}
              />
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Audio settings</Text>
          <Text style={styles.info}>Custom Adhan: Azaan.mp3</Text>
          <Text style={styles.info}>Alexa group: Everywhere</Text>
          <Text style={styles.info}>Volume: {volume}/10</Text>
          <View style={styles.controls}>
            <Text onPress={() => setVolume(Math.max(0, volume - 1))} style={styles.control}>−</Text>
            <Text onPress={() => setVolume(Math.min(10, volume + 1))} style={styles.control}>+</Text>
          </View>
        </View>

        <Text style={styles.footer}>Prayer times: Jamiyat Bradford</Text>
        <Text style={styles.footer}>Uses prayer beginning times, not Jamaat.</Text>
        <Text style={styles.footer}>Cloud and Alexa connection: setup pending.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101B22' },
  content: { padding: 24, paddingTop: 55 },
  logo: { color: '#48D6B0', fontSize: 34, fontWeight: 'bold' },
  subtitle: { color: '#A6B6BE', marginTop: 8, marginBottom: 28 },
  card: {
    backgroundColor: '#1B2A33',
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
  },
  heading: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold', marginBottom: 16 },
  prayer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  prayerName: { color: '#FFFFFF', fontSize: 17 },
  info: { color: '#C4D0D5', fontSize: 15, marginBottom: 12 },
  controls: { flexDirection: 'row', gap: 24, marginTop: 8 },
  control: { color: '#48D6B0', fontSize: 30, fontWeight: 'bold' },
  footer: { color: '#82949D', fontSize: 12, textAlign: 'center', marginTop: 8 },
});
