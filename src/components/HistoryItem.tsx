import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Card, IconButton, Text} from 'react-native-paper';

import type {HistoryEntry} from '@store/useAppStore';

type Props = {
  item: HistoryEntry;
  onReuse: () => void;
  onDelete: () => void;
};

const HistoryItem: React.FC<Props> = ({item, onReuse, onDelete}) => (
  <Card style={styles.card} mode="elevated" onPress={onReuse}>
    <Card.Content style={styles.row}>
      <View style={styles.textContainer}>
        <Text variant="labelLarge" numberOfLines={1} style={styles.expressionText}>
          {item.expression}
        </Text>
        <Text variant="titleLarge" numberOfLines={1} style={styles.resultText}>
          {item.result}
        </Text>
        <Text variant="labelSmall" style={styles.timestamp}>
          {new Date(item.timestamp).toLocaleString()}
        </Text>
      </View>
  <IconButton icon="delete-outline" onPress={onDelete} accessibilityLabel="Delete entry" />
    </Card.Content>
  </Card>
);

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
