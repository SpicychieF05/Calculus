import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Card, IconButton, Text} from 'react-native-paper';

import type {HistoryEntry} from '@store/useAppStore';

type Props = {
  item: HistoryEntry;
  onReuse: () => void;
  onDelete: () => void;
};

const HistoryItem: React.FC<Props> = ({item, onReuse, onDelete}) => {
  const accessibilityLabel = `Calculation: ${item.expression} equals ${item.result}, performed at ${new Date(item.timestamp).toLocaleString()}`;

  return (
    <Card
      style={styles.card}
      mode="elevated"
      onPress={onReuse}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint="Double tap to reuse this calculation"
    >
      <Card.Content style={styles.row}>
        <View style={styles.textContainer}>
          <Text variant="labelLarge" numberOfLines={1} style={styles.expressionText} accessible={false}>
            {item.expression}
          </Text>
          <Text variant="titleLarge" numberOfLines={1} style={styles.resultText} accessible={false}>
            {item.result}
          </Text>
          <Text variant="labelSmall" style={styles.timestamp} accessible={false}>
            {new Date(item.timestamp).toLocaleString()}
          </Text>
        </View>
        <IconButton
          icon="delete-outline"
          onPress={onDelete}
          accessibilityLabel="Delete calculation"
          accessibilityHint="Double tap to remove this calculation from history"
          accessibilityRole="button"
        />
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  expressionText: {
    marginBottom: 4,
  },
  resultText: {
    marginBottom: 4,
  },
  timestamp: {
    opacity: 0.6,
  },
});

export default HistoryItem;
