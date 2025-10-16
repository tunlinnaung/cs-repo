import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import PolicyRepository from '../../data/repositories/PolicyRepository';
import { Policy } from '../../domain/entities/Policy';

export default function DashboardScreen({ navigation }: any) {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCoverage, setTotalCoverage] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const data = await PolicyRepository.getPolicies();
      setPolicies(data);
      const total = data.reduce((sum, policy) => sum + policy.coverage, 0);
      setTotalCoverage(total);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome back,</Text>
        <Text style={styles.userName}>John Doe</Text>
      </View>

      <View style={styles.coverageCard}>
        <Text style={styles.coverageLabel}>Total Coverage</Text>
        <Text style={styles.coverageAmount}>{totalCoverage.toLocaleString()} MMK</Text>
        <Text style={styles.activePolicies}>Active Policies: {policies.length}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>Make Payment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>File Claim</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>View Documents</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>Contact Support</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {policies.slice(0, 3).map((policy) => (
          <View key={policy.id} style={styles.activityItem}>
            <Text style={styles.activityTitle}>{policy.type}</Text>
            <Text style={styles.activitySubtitle}>Policy #{policy.policyNumber}</Text>
            <Text style={styles.activityStatus}>{policy.status}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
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
  header: {
    backgroundColor: '#1e40af',
    padding: 20,
    paddingTop: 40,
  },
  welcome: {
    color: '#ffffff',
    fontSize: 16,
  },
  userName: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  coverageCard: {
    backgroundColor: '#1e40af',
    margin: 16,
    padding: 24,
    borderRadius: 12,
  },
  coverageLabel: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 8,
  },
  coverageAmount: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  activePolicies: {
    color: '#ffffff',
    fontSize: 16,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f2937',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    width: '48%',
    alignItems: 'center',
  },
  actionText: {
    color: '#1e40af',
    fontWeight: '600',
  },
  activityItem: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  activitySubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  activityStatus: {
    fontSize: 12,
    color: '#10b981',
    marginTop: 4,
  },
});
