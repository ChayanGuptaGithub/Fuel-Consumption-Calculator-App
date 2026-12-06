import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '../components/Header';

const TripHistory = () => {
  const [trips, setTrips] = useState<any[]>([]);

  // Load saved trips whenever the tab opens
  useFocusEffect(
    useCallback(() => {
      const loadTrips = async () => {
        try {
          const saved = await AsyncStorage.getItem('trips');
          setTrips(saved ? JSON.parse(saved) : []);
        } catch (error) {
          console.error('Failed to load trips:', error);
        }
      };
      loadTrips();
    }, [])
  );

  // Remove one trip by id
  const deleteTrip = async (idToDelete: string) => {
    try {
      const newList = trips.filter((item) => item.id !== idToDelete);
      setTrips(newList);
      await AsyncStorage.setItem('trips', JSON.stringify(newList));
    } catch (error) {
      console.error('Failed to delete trip:', error);
    }
  };

  // Total across all saved trips
  const totalFuel = trips.reduce((sum, item) => sum + (parseFloat(item.fuel) || 0), 0);
  const totalCost = trips.reduce((sum, item) => sum + (parseFloat(item.cost) || 0), 0);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.list}>
        <Header />

        {trips.length > 0 && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Overall Summary</Text>
            <Text style={styles.summaryText}>
              Total Fuel Consumed: {totalFuel.toFixed(2)} L
            </Text>
            <Text style={styles.summaryText}>
              Total Cost: {'\u20B9'} {totalCost.toFixed(2)}
            </Text>
          </View>
        )}

        {trips.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyText}>No saved trips yet.</Text>
          </View>
        ) : (
          trips.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.dateText}>{item.date}</Text>
              <Text style={styles.valueText}>Fuel Consumed: {item.fuel} L</Text>
              <Text style={styles.valueText}>Trip Cost: {'\u20B9'} {item.cost}</Text>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteTrip(item.id)}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default TripHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  list: {
    paddingBottom: 24,
    gap: 14,
  },
  summaryCard: {
    marginHorizontal: 16,
    marginTop: 12,
    flexDirection: 'column',
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 16,
    gap: 6,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e2e8f0',
  },
  card: {
    marginHorizontal: 16,
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748b',
  },
  valueText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 4,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748b',
  },
});