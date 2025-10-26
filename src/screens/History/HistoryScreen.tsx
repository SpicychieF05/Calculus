import React, {useCallback} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {Appbar, Text} from 'react-native-paper';

import HistoryItem from '@components/HistoryItem';
import {useAppStore} from '@store/useAppStore';

const HistoryScreen: React.FC = () => {
  const {history, removeHistoryEntry, clearHistory, reuseHistoryEntry} = useAppStore();

  const handleReuse = useCallback(
    (id: string) => {
      const entry = history.find(item => item.id === id);
      if (entry) {
        reuseHistoryEntry(entry);
      }
    },
    [history, reuseHistoryEntry],
  );

  return (
    <View style={styles.container}>
      <Appbar.Header elevated mode="small">
        <Appbar.Content title="History" />
        {history.length > 0 && <Appbar.Action icon="delete-sweep-outline" onPress={clearHistory} />}
      </Appbar.Header>

      {history.length === 0 ? (
        <View style={styles.emptyState}>
          <Text variant="headlineSmall" style={styles.emptyTitle}>
            No history yet
          </Text>
          <Text variant="bodyMedium" style={styles.emptySubtitle}>
            Calculate something and results will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={styles.listContent}
          data={history}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <HistoryItem
              item={item}
              onDelete={() => removeHistoryEntry(item.id)}
              onReuse={() => handleReuse(item.id)}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 24,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: 'center',
    opacity: 0.7,
    marginTop: 4,
  },
});

export default HistoryScreen;
