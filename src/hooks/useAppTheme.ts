import {useMemo} from 'react';
import {useColorScheme} from 'react-native';

import {useAppStore} from '@store/useAppStore';
import {getAppTheme} from '@theme/index';

export const useAppTheme = () => {
  const systemScheme = useColorScheme();
  const prefersDark = systemScheme === 'dark';
  const {themeMode, setThemeMode} = useAppStore();

  const theme = useMemo(() => getAppTheme(themeMode, prefersDark), [themeMode, prefersDark]);
  const isDark = themeMode === 'system' ? prefersDark : themeMode === 'dark';

  return {
    theme,
    themeMode,
    isDark,
    setThemeMode,
  };
};
