import React, {useMemo} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer, DefaultTheme, DarkTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import CalculatorScreen from '@screens/Calculator/CalculatorScreen';
import CurrencyConverterScreen from '@screens/CurrencyConverter/CurrencyConverterScreen';
import AgeCalculatorScreen from '@screens/AgeCalculator/AgeCalculatorScreen';
import TemperatureConverterScreen from '@screens/TemperatureConverter/TemperatureConverterScreen';
import LengthConverterScreen from '@screens/LengthConverter/LengthConverterScreen';
import HistoryScreen from '@screens/History/HistoryScreen';
import SettingsScreen from '@screens/Settings/SettingsScreen';
import SplashScreen from '@screens/Splash/SplashScreen';
import {useAppTheme} from '@hooks/useAppTheme';

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  Calculator: undefined;
  Converters: undefined;
  History: undefined;
  Settings: undefined;
};

export type ConvertersTabParamList = {
  Currency: undefined;
  Age: undefined;
  Temperature: undefined;
  Length: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const ConvertersTab = createMaterialTopTabNavigator<ConvertersTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, string> = {
  Calculator: 'calculator-variant-outline',
  Converters: 'swap-horizontal-circle-outline',
  History: 'history',
  Settings: 'cog-outline',
};

type TabBarIconProps = {
  color: string;
  size: number;
};

const createTabBarIcon = (routeName: keyof MainTabParamList) =>
  ({color, size}: TabBarIconProps) => <Icon name={TAB_ICONS[routeName]} color={color} size={size} />;

const ConvertersNavigator = () => {
  const {theme} = useAppTheme();

  return (
    <ConvertersTab.Navigator
      screenOptions={{
        tabBarIndicatorStyle: {backgroundColor: theme.colors.primary},
        tabBarStyle: {backgroundColor: theme.colors.surface},
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
      }}
    >
      <ConvertersTab.Screen name="Currency" component={CurrencyConverterScreen} />
      <ConvertersTab.Screen name="Age" component={AgeCalculatorScreen} />
      <ConvertersTab.Screen name="Temperature" component={TemperatureConverterScreen} />
      <ConvertersTab.Screen name="Length" component={LengthConverterScreen} />
    </ConvertersTab.Navigator>
  );
};

const MainTabs = () => {
  const {theme} = useAppTheme();
  const tabBarIcons = React.useMemo(
    () => ({
      Calculator: createTabBarIcon('Calculator'),
      Converters: createTabBarIcon('Converters'),
      History: createTabBarIcon('History'),
      Settings: createTabBarIcon('Settings'),
    }),
    [],
  );

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: tabBarIcons[route.name as keyof MainTabParamList],
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {backgroundColor: theme.colors.surface},
      })}
    >
      <Tab.Screen name="Calculator" component={CalculatorScreen} />
      <Tab.Screen name="Converters" component={ConvertersNavigator} options={{title: 'Converters'}} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const {theme, isDark} = useAppTheme();
  const navigationTheme = useMemo(
    () => ({
      ...(isDark ? DarkTheme : DefaultTheme),
      colors: {
        ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.onSurface,
        border: theme.colors.outline,
        primary: theme.colors.primary,
      },
    }),
    [isDark, theme.colors.background, theme.colors.onSurface, theme.colors.outline, theme.colors.primary, theme.colors.surface],
  );

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
