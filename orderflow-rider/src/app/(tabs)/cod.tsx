import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRiderStore } from '@/store/rider-store';

export default function CodScreen() {
  const { codHeldTotal, jobs } = useRiderStore();
  const codJobs = jobs.filter((j) => j.paymentType === 'COD');

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.label}>TOTAL COD HELD</Text>
        <Text style={styles.amount}>Rs {codHeldTotal.toLocaleString()}</Text>
        <Text style={styles.sub}>Settle at Colombo Main before 7:00 PM</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.sectionTitle}>COD Orders Today</Text>
        {codJobs.map((job) => (
          <View key={job.id} style={styles.row}>
            <View>
              <Text style={styles.orderNum}>{job.orderNumber}</Text>
              <Text style={styles.customer}>{job.customerName}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.rowAmount}>
                Rs {job.codAmount.toLocaleString()}
              </Text>
              <Text
                style={[
                  styles.status,
                  {
                    color:
                      job.status === 'DELIVERED' ? '#15803D' : '#9A6700',
                  },
                ]}>
                {job.status === 'DELIVERED' ? 'Collected' : 'Pending'}
              </Text>
            </View>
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
    paddingVertical: 20,
  },
  label: { color: '#9CA3AF', fontSize: 11, fontWeight: '700', letterSpacing: 0.7 },
  amount: { color: '#FFFFFF', fontSize: 28, fontWeight: '800', marginTop: 4 },
  sub: { color: '#A1A1AA', fontSize: 12, marginTop: 4 },
  list: { padding: 16, gap: 10 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#11141A', marginBottom: 4 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
  },
  orderNum: { fontSize: 13, fontWeight: '700', color: '#11141A' },
  customer: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  rowAmount: { fontSize: 14, fontWeight: '700', color: '#11141A' },
  status: { fontSize: 11, fontWeight: '700', marginTop: 2 },
});
