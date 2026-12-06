import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '../components/Header';

const TripDetails = () => {
  const [mileage, setMileage] = useState('0');
  const [distance, setDistance] = useState('0');
  const [cost, setCost] = useState('0');

  const result = useMemo(() => {
    const mil = parseFloat(mileage);
    const dis = parseFloat(distance);
    const cst = parseFloat(cost);

    const validMil = Number.isFinite(mil) && mil > 0 ? mil : 0;
    const validDis = Number.isFinite(dis) && dis > 0 ? dis : 0;
    const validCst = Number.isFinite(cst) && cst > 0 ? cst : 0;

    const fuelNeeded = validMil > 0 ? validDis / validMil : 0;
    const totalCost = fuelNeeded * validCst;

    return { fuelNeeded, totalCost };
  }, [mileage, distance, cost]);

  const saveData = async () => {
    try {
      const fuelValue = result.fuelNeeded.toFixed(2);
      const costValue = result.totalCost.toFixed(2);
      const today = new Date();
      const dateText = `${today.getDate()} / ${today.getMonth() + 1} / ${today.getFullYear()}`;

      const oldData = await AsyncStorage.getItem('trips');
      const tripsList = oldData ? JSON.parse(oldData) : [];

      const newTrip = {
        id: Date.now().toString(),
        date: dateText,
        fuel: fuelValue,
        cost: costValue,
      };

      tripsList.unshift(newTrip);
      await AsyncStorage.setItem('trips', JSON.stringify(tripsList));

      Alert.alert('Saved', `Fuel: ${fuelValue} L | Cost: \u20B9${costValue}`);
    } catch (error) {
      Alert.alert('Error', 'Could not save trip');
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView>
        <Header />

        <View style={styles.form}>
          <View style={styles.card}>
            <Text style={styles.label}>Mileage</Text>
            <TextInput
              value={mileage}
              onChangeText={setMileage}
              style={styles.input}
              keyboardType="decimal-pad"
            />
            <Text style={styles.unit}>{mileage || '0'} kmpl</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Distance travelled (in Kms)</Text>
            <TextInput
              value={distance}
              onChangeText={setDistance}
              style={styles.input}
              keyboardType="decimal-pad"
            />
            <Text style={styles.unit}>{distance || '0'} km</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Fuel Cost per litre</Text>
            <TextInput
              value={cost}
              onChangeText={setCost}
              style={styles.input}
              keyboardType="decimal-pad"
            />
            <Text style={styles.unit}>{'\u20B9'} {cost || '0'}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Fuel Consumed :</Text>
            <Text style={styles.resultValue}>{result.fuelNeeded.toFixed(2)} L</Text>

            <Text style={styles.label}>Trip Cost :</Text>
            <Text style={styles.resultValue}>{'\u20B9'} {result.totalCost.toFixed(2)}</Text>

            <TouchableOpacity style={styles.saveButton} onPress={saveData}>
              <Text style={styles.saveButtonText}>Save Trip</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default TripDetails;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  form: {
    flexDirection: 'column',
    padding: 16,
    gap: 18,
  },
  card: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    alignItems: 'center',
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  input: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0f172a',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    width: '100%',
    textAlign: 'center',
  },
  unit: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748b',
  },
  resultValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  saveButton: {
    backgroundColor: 'rgba(16, 200, 19, 0.81)',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 6,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});