import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import PlayerScreen from './screens/PlayerScreen';

function App() {
  return (
    <SafeAreaProvider>
      <PlayerScreen />
    </SafeAreaProvider>
  );
}

export default App;
