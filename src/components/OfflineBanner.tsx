import React from 'react';
import {StyleSheet} from 'react-native';
import {Banner} from 'react-native-paper';
import {useNetworkStatus} from '@hooks/useNetworkStatus';

type OfflineBannerProps = {
  visible?: boolean;
  onDismiss?: () => void;
};

/**
 * Banner component that displays when the device is offline
 * Shows cached data indicator for better UX
 */
export const OfflineBanner: React.FC<OfflineBannerProps> = ({visible, onDismiss}) => {
  const {isOffline} = useNetworkStatus();
  
  const shouldShow = visible !== undefined ? visible : isOffline;

  if (!shouldShow) {
    return null;
  }

  return (
    <Banner
      visible={shouldShow}
      icon="wifi-off"
      style={styles.banner}
      actions={
        onDismiss
          ? [
              {
                label: 'Dismiss',
                onPress: onDismiss,
              },
            ]
          : []
      }
    >
      You're offline. Showing cached data if available.
    </Banner>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#FFA726',
  },
});
