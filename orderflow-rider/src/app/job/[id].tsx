import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRiderStore } from '@/store/rider-store';

const FAIL_REASONS = [
  'Not at home',
  'Customer refused',
  'Wrong address',
  'Phone off',
];

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { jobs, markDelivered, markFailed } = useRiderStore();
  const [showReasons, setShowReasons] = useState(false);

  const job = jobs.find((j) => j.id === id) ?? jobs[0];
  const isCod = job.paymentType === 'COD';

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Job {job.orderNumber}</Text>
        <View style={{ width: 52 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        {/* Route Preview Card */}
        <View style={styles.mapCard}>
          <Text style={styles.mapLabel}>ROUTE PREVIEW · {job.zone}</Text>
          <Text style={styles.mapHint}>
            Tap Call or WhatsApp before arriving at the gate.
          </Text>
        </View>

        {/* Customer Info */}
        <View style={styles.card}>
          <Text style={styles.customerName}>{job.customerName}</Text>
          <Text style={styles.address}>{job.address}</Text>

          <View style={styles.contactRow}>
            <Pressable
              onPress={() =>
                Linking.openURL(`tel:${job.phone.replace(/\s+/g, '')}`)
              }
              style={styles.contactBtn}>
              <Text style={styles.contactBtnText}>📞 Call</Text>
            </Pressable>
            <Pressable
              onPress={() =>
                Linking.openURL(
                  `https://wa.me/94${job.phone.replace(/\D/g, '').slice(1)}`
                )
              }
              style={styles.contactBtn}>
              <Text style={styles.contactBtnText}>💬 WhatsApp</Text>
            </Pressable>
          </View>
        </View>

        {/* Payment & Items */}
        <View style={styles.card}>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Items</Text>
            <Text style={styles.metaVal}>{job.itemsCount} products</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Payment</Text>
            <Text style={styles.metaVal}>
              {isCod ? 'Cash on delivery' : 'Prepaid'}
            </Text>
          </View>
          <View style={[styles.metaRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.collectLabel}>Collect</Text>
            <Text style={styles.collectVal}>
              {isCod ? `Rs ${job.codAmount.toLocaleString()}` : 'Rs 0 (Paid)'}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        {showReasons ? (
          <View style={styles.card}>
            <Text style={styles.reasonTitle}>Select failure reason</Text>
            <View style={styles.reasonList}>
              {FAIL_REASONS.map((reason) => (
                <Pressable
                  key={reason}
                  onPress={() => {
                    markFailed(job.id, reason);
                    router.back();
                  }}
                  style={styles.reasonBtn}>
                  <Text style={styles.reasonText}>{reason}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.actionRow}>
            <Pressable
              onPress={() => setShowReasons(true)}
              style={styles.failBtn}>
              <Text style={styles.failBtnText}>Not delivered</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                markDelivered(job.id);
                router.back();
              }}
              style={styles.deliverBtn}>
              <Text style={styles.deliverBtnText}>✓ Mark delivered</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            On tap, the customer gets a &ldquo;Delivered&rdquo; SMS and the COD
            is added to your settlement sheet.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F3F1EC' },
  header: {
    backgroundColor: '#11141A',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: { paddingVertical: 4, paddingRight: 8 },
  backText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  headerTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  body: { padding: 16, gap: 12 },
  mapCard: {
    backgroundColor: '#11141A',
    borderRadius: 14,
    padding: 18,
  },
  mapLabel: { color: '#FF5B29', fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  mapHint: { color: '#D4D4D8', fontSize: 13, marginTop: 6 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
  },
  customerName: { fontSize: 18, fontWeight: '700', color: '#11141A' },
  address: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  contactRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  contactBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  contactBtnText: { fontSize: 13, fontWeight: '700', color: '#11141A' },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  metaLabel: { fontSize: 13, color: '#6B7280' },
  metaVal: { fontSize: 13, fontWeight: '700', color: '#11141A' },
  collectLabel: { fontSize: 14, fontWeight: '700', color: '#11141A' },
  collectVal: { fontSize: 18, fontWeight: '800', color: '#FF5B29' },
  actionRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  failBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  failBtnText: { fontSize: 14, fontWeight: '700', color: '#11141A' },
  deliverBtn: {
    flex: 1.3,
    backgroundColor: '#FF5B29',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  deliverBtnText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  reasonTitle: { fontSize: 14, fontWeight: '700', color: '#11141A', marginBottom: 10 },
  reasonList: { gap: 8 },
  reasonBtn: {
    backgroundColor: '#F3F1EC',
    borderRadius: 10,
    padding: 12,
  },
  reasonText: { fontSize: 13, fontWeight: '600', color: '#11141A' },
  infoBox: {
    backgroundColor: '#DCFCE7',
    borderRadius: 12,
    padding: 12,
  },
  infoText: { fontSize: 12, color: '#166534', lineHeight: 18 },
});
