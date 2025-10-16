import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import PolicyRepository from '../../data/repositories/PolicyRepository';
import { Policy } from '../../domain/entities/Policy';

export default function PoliciesScreen({ navigation }: any) {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {
    try {
      const data = await PolicyRepository.getPolicies();
      setPolicies(data);
    } catch (error) {
      console.error('Error loading policies:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderPolicy = ({ item }: { item: Policy }) => (
    <TouchableOpacity style={styles.policyCard}>
      <View style={styles.policyHeader}>
        <Text style={styles.policyType}>{item.type}</Text>
        <View style={[
          styles.statusBadge,
          { backgroundColor: item.status === 'Active' ? '#10b981' : '#6b7280' }
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.policyNumber}>Policy #{item.policyNumber}</Text>
      <View style={styles.policyDetails}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Coverage</Text>
          <Text style={styles.detailValue}>{item.coverage.toLocaleString()} MMK</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Premium</Text>
          <Text style={styles.detailValue}>{item.premium.toLocaleString()} MMK</Text>
        </View>
      </View>
      <Text style={styles.dateRange}>
        {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={policies}
        renderItem={renderPolicy}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 16,
  },
  policyCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  policyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  policyType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  policyNumber: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  policyDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  dateRange: {
    fontSize: 12,
    color: '#6b7280',
  },
});
