import React, {useMemo, useState} from 'react';
import {Platform, StyleSheet, View} from 'react-native';
import {Appbar, Button, Text} from 'react-native-paper';
import DateTimePicker, {DateTimePickerAndroid} from '@react-native-community/datetimepicker';

import {calculateAge} from '@utils/conversionUtils';

const formatDate = (date: Date) => date.toLocaleDateString();

const AgeCalculatorScreen: React.FC = () => {
  const [birthDate, setBirthDate] = useState(new Date(1995, 0, 1));
  const [referenceDate, setReferenceDate] = useState(new Date());
  const [showBirthPicker, setShowBirthPicker] = useState(false);
  const [showReferencePicker, setShowReferencePicker] = useState(false);

  const openPicker = (type: 'birth' | 'reference') => {
    const current = type === 'birth' ? birthDate : referenceDate;
    const update = type === 'birth' ? setBirthDate : setReferenceDate;
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: current,
        onChange: (_, selectedDate) => {
          if (selectedDate) {
            update(selectedDate);
          }
        },
        mode: 'date',
      });
    } else {
      if (type === 'birth') {
        setShowBirthPicker(true);
      } else {
        setShowReferencePicker(true);
      }
    }
  };

  const age = useMemo(() => calculateAge(birthDate, referenceDate), [birthDate, referenceDate]);

  return (
    <View style={styles.container}>
      <Appbar.Header mode="small" elevated>
        <Appbar.Content title="Age" />
      </Appbar.Header>
      <View style={styles.content}>
        <View style={styles.selectorRow}>
          <Button mode="outlined" onPress={() => openPicker('birth')} style={styles.selectorButton}>
            DOB: {formatDate(birthDate)}
          </Button>
          <Button mode="outlined" onPress={() => openPicker('reference')} style={styles.selectorButton}>
            As of: {formatDate(referenceDate)}
          </Button>
        </View>

        {Platform.OS !== 'android' && showBirthPicker && (
          <DateTimePicker
            value={birthDate}
            mode="date"
            display="inline"
            onChange={(_, date) => {
              if (date) {
                setBirthDate(date);
              }
              setShowBirthPicker(false);
            }}
          />
        )}

        {Platform.OS !== 'android' && showReferencePicker && (
          <DateTimePicker
            value={referenceDate}
            mode="date"
            display="inline"
            onChange={(_, date) => {
              if (date) {
                setReferenceDate(date);
              }
              setShowReferencePicker(false);
            }}
          />
        )}

        <View style={styles.resultCard}>
          <Text variant="headlineSmall" style={styles.resultMain}>
            {age.years} Years
          </Text>
          <Text variant="bodyLarge" style={styles.resultSubtitle}>
            {age.months} months • {age.days} days
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  selectorRow: {
    marginBottom: 24,
  },
  resultCard: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(125, 82, 96, 0.12)',
    marginTop: 16,
  },
  selectorButton: {
    marginBottom: 12,
  },
  resultMain: {
    marginBottom: 4,
  },
  resultSubtitle: {
    marginTop: 4,
  },
});

export default AgeCalculatorScreen;
