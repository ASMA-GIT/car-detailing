import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { log } from '@/utils/logger';

export default function App() {
  log.info('App initialized');
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app! Hey</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

