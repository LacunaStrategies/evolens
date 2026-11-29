import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import * as Application from 'expo-application';

import { useTranslate } from '@/localization/utils';
import { TextStyles } from '@/theme/TextStyles';

export function VersionString() {
  // e.g., "1.2.0"
  const semVersion = Application.nativeApplicationVersion;
  // e.g., "42"
  const buildNumber = Application.nativeBuildVersion;

  const translate = useTranslate();

  return (
    <View style={styles.container}>
      <Text style={[TextStyles.bodyExtraSmall, styles.text]}>
        {translate('settings.version')}: {semVersion} ({buildNumber})
      </Text>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    alignItems: 'center',
  },
  text: {
    color: theme.colors.muted_foreground,
  },
}));
