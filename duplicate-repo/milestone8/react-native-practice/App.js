import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import * as Linking from 'expo-linking';
import Home from './Home';
import Profile from './Profile';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: [Linking.createURL('/')],
  config : {
    screens: {
      Home: '',
      Profile: 'profile'
    }
  }
}

export default function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <PaperProvider>
      <NavigationContainer linking={linking} onStateChange={(state) => console.log(state)}>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Profile" component={Profile} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
    </GestureHandlerRootView>
  );
}
