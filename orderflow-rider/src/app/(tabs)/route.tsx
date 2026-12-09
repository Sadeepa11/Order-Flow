import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRiderStore } from '@/store/rider-store';

export default function RouteScreen() {
  const { zone, jobs } = useRiderStore();

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Live Route</Text>
        <Text style={styles.sub}>{zone} · {jobs.length} stops</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {jobs.map((job, idx) => (
          <View key={job.id} style={styles.stopCard}>
            <View style={styles.indexCircle}>
              <Text style={styles.indexText}>{idx + 1}</Text>
            </View>
            <View style={styles.stopInfo}>
              <Text style={styles.stopName}>
                {job.orderNumber} · {job.customerName}
              </Text>
              <Text style={styles.stopAddress}>{job.address}</Text>
              <Text style={styles.stopZone}>{job.zone}</Text>
            </View>
            <Text style={styles.stopStatus}>{job.status}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F3F1EC' },
  header: {
    backgroundColor: '#11141A',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  title: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  sub: { color: '#A1A1AA', fontSize: 12, marginTop: 2 },
  list: { padding: 16, gap: 10 },
  stopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
  },
  indexCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FF5B29',
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  stopInfo: { flex: 1 },
  stopName: { fontSize: 14, fontWeight: '700', color: '#11141A' },
  stopAddress: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  stopZone: { fontSize: 11, color: '#9CA3AF', marginTop: 2 },
  stopStatus: { fontSize: 11, fontWeight: '700', color: '#0F766E' },
});
