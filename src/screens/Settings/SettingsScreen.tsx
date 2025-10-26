import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {Appbar, Button, List, SegmentedButtons} from 'react-native-paper';

import {useAppStore} from '@store/useAppStore';
import type {ThemeMode} from '@theme/index';

const SettingsScreen: React.FC = () => {
  const {themeMode, setThemeMode, clearHistory, history} = useAppStore();

  const historyCount = history.length;
  const hasHistory = historyCount > 0;

  type LeftItemProps = Parameters<NonNullable<React.ComponentProps<typeof List.Item>['left']>>[0];

  const renderDeleteIcon = React.useCallback((props: LeftItemProps) => <List.Icon {...props} icon="delete-forever" />, []);
  const renderClearButton = React.useCallback(
    () => (
      <Button mode="contained-tonal" onPress={clearHistory} disabled={!hasHistory}>
        Clear
      </Button>
    ),
    [clearHistory, hasHistory],
  );
  const renderInfoIcon = React.useCallback((props: LeftItemProps) => <List.Icon {...props} icon="information-outline" />, []);
  const renderAccountIcon = React.useCallback((props: LeftItemProps) => <List.Icon {...props} icon="account" />, []);

  return (
    <View style={styles.container}>
      <Appbar.Header elevated mode="small">
        <Appbar.Content title="Settings" />
      </Appbar.Header>
      <ScrollView contentContainerStyle={styles.content}>
        <List.Section title="Appearance" style={styles.section}>
          <SegmentedButtons
            value={themeMode}
            onValueChange={value => setThemeMode(value as ThemeMode)}
            buttons={[
              {value: 'system', label: 'System'},
              {value: 'light', label: 'Light'},
              {value: 'dark', label: 'Dark'},
            ]}
          />
        </List.Section>

        <List.Section title="Data" style={styles.section}>
          <List.Item
            title="Clear history"
            description={!hasHistory ? 'Nothing to clear' : `${historyCount} entries stored`}
            left={renderDeleteIcon}
            right={renderClearButton}
          />
        </List.Section>

        <List.Section title="About" style={styles.section}>
          <List.Item title="SmartCalc Plus" description="Version 0.1.0" left={renderInfoIcon} />
          <List.Item title="Developer" description="Your Name" left={renderAccountIcon} />
        </List.Section>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  section: {
    marginBottom: 24,
  },
});

export default SettingsScreen;
