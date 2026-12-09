import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRiderStore } from '@/store/rider-store';

export default function ProfileScreen() {
  const { riderName, zone } = useRiderStore();

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.card}>
        <Image
          source={require('../../../assets/images/splash-icon.png')}
          style={styles.logo}
          contentFit="contain"
        />
        <Text style={styles.name}>{riderName}</Text>
        <Text style={styles.role}>OrderFlow Rider · {zone}</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statVal}>92%</Text>
            <Text style={styles.statLbl}>30-day success</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statVal}>148</Text>
            <Text style={styles.statLbl}>Deliveries (30d)</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F3F1EC',
    padding: 18,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  logo: { width: 64, height: 64, borderRadius: 16 },
  name: { fontSize: 20, fontWeight: '700', color: '#11141A', marginTop: 12 },
  role: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  stats: { flexDirection: 'row', gap: 20, marginTop: 24 },
  stat: {
    alignItems: 'center',
    backgroundColor: '#F3F1EC',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  statVal: { fontSize: 20, fontWeight: '800', color: '#11141A' },
  statLbl: { fontSize: 11, color: '#6B7280', marginTop: 2 },
});
