import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import PlayerVertical from './layout/PlayerVertical';

function App() {
  return (
    <SafeAreaProvider>
      <PlayerVertical />
    </SafeAreaProvider>
  );
}

export default App;
