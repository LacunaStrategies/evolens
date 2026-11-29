import React from 'react';
import { StyleSheet } from 'react-native-unistyles';

import ScreenWrapper from '@/shared/components/ScreenWrapper';
import { ms } from '@/shared/utils';

import { VersionString } from '../components';

export function SettingsScreen() {
  return (
    <ScreenWrapper scrollable style={styles.container}>
      <VersionString />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    paddingLeft: rt.insets.left + ms(theme.spacing.screen_gutter),
    paddingRight: rt.insets.right + ms(theme.spacing.screen_gutter),
  },
}));
