import React, {useEffect} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import type {RootStackParamList} from '@navigation/AppNavigator';

const SplashScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'Splash'>> = ({navigation}) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const theme = useTheme();

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    const timeout = setTimeout(() => {
      navigation.replace('Main');
    }, 1800);

    return () => clearTimeout(timeout);
  }, [fadeAnim, navigation]);

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.primary}]}>
      <Animated.View style={{opacity: fadeAnim}}>
        <Text variant="headlineSmall" style={styles.title}>
          SmartCalc Plus
        </Text>
        <Text variant="bodyLarge" style={styles.subtitle}>
          Everyday tools, simplified
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.8,
  },
});

export default SplashScreen;
