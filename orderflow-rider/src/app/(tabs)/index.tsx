import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useRiderStore } from '@/store/rider-store';

export default function RiderJobsScreen() {
  const { riderName, zone, onDuty, codHeldTotal, jobs, toggleOnDuty } =
    useRiderStore();

  const remaining = jobs.filter(
    (j) => j.status === 'PENDING' || j.status === 'IN_PROGRESS'
  ).length;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* Dark Rider Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>MK</Text>
            </View>
            <View>
              <Text style={styles.riderName}>{riderName}</Text>
              <Text style={styles.riderZone}>
                {zone} · {onDuty ? 'On duty' : 'Offline'}
              </Text>
            </View>
          </View>
          <Switch
            value={onDuty}
            onValueChange={toggleOnDuty}
            trackColor={{ false: '#3F3F46', true: '#16A34A' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>TODAY</Text>
            <Text style={styles.kpiVal}>{jobs.length} jobs</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>COD HELD</Text>
            <Text style={styles.kpiVal}>
              Rs {codHeldTotal.toLocaleString()}
            </Text>
          </View>
        </View>
      </View>

      {/* Job List */}
      <ScrollView contentContainerStyle={styles.list}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Next stops</Text>
          <Text style={styles.sectionCount}>{remaining} remaining</Text>
        </View>

        {jobs.map((job) => {
          const isCod = job.paymentType === 'COD';
          return (
            <Pressable
              key={job.id}
              onPress={() => router.push(`/job/${job.id}`)}
              style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.orderNum}>{job.orderNumber}</Text>
                <View
                  style={[
                    styles.pill,
                    { backgroundColor: isCod ? '#FEF3C7' : '#DCFCE7' },
                  ]}>
                  <Text
                    style={[
                      styles.pillText,
                      { color: isCod ? '#9A6700' : '#15803D' },
                    ]}>
                    {isCod ? '• COD' : '• Prepaid'}
                  </Text>
                </View>
              </View>

              <Text style={styles.customerName}>{job.customerName}</Text>
              <Text style={styles.address}>{job.address}</Text>

              <View style={styles.cardFoot}>
                <Text style={styles.amount}>
                  {isCod ? `Rs ${job.codAmount.toLocaleString()}` : 'Paid'}
                </Text>
                <View style={styles.actions}>
                  {job.status === 'DELIVERED' ? (
                    <View style={styles.doneBadge}>
                      <Text style={styles.doneBadgeText}>Delivered ✓</Text>
                    </View>
                  ) : job.status === 'FAILED' ? (
                    <View style={styles.failBadge}>
                      <Text style={styles.failBadgeText}>Failed</Text>
                    </View>
                  ) : (
                    <View style={styles.startBtn}>
                      <Text style={styles.startBtnText}>Start</Text>
                    </View>
                  )}
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F3F1EC',
  },
  header: {
    backgroundColor: '#11141A',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 18,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#27272A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  riderName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  riderZone: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 2,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#1C2029',
    borderRadius: 12,
    padding: 12,
  },
  kpiLabel: {
    color: '#9CA3AF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  kpiVal: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#11141A',
  },
  sectionCount: {
    fontSize: 12,
    color: '#6B7280',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderNum: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
  },
  pill: {
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  customerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#11141A',
    marginTop: 6,
  },
  address: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  cardFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#11141A',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  startBtn: {
    backgroundColor: '#FF5B29',
    borderRadius: 9,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  startBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  doneBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  doneBadgeText: {
    color: '#15803D',
    fontWeight: '700',
    fontSize: 12,
  },
  failBadge: {
    backgroundColor: '#FEE2E2',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  failBadgeText: {
    color: '#B91C1C',
    fontWeight: '700',
    fontSize: 12,
  },
});
