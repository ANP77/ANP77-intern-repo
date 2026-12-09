import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import * as Linking from 'expo-linking';
import Home from './Home';
import Profile from './Profile';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as Sentry from '@sentry/react-native';
import './i18n';

Sentry.init({
  dsn: 'https://4f4324bb3e5a95a287f12eb64ac838d0@o4512572211789824.ingest.de.sentry.io/4512572215066704',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1.0,

  // Profiles a share of sampled traces. Adjust this value in production.
  profilesSampleRate: 1.0,

  // Enable Logs
  enableLogs: true,

  // Define how likely Replay events are sampled.
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 0.1,

  // Define how likely Replay events are sampled when an error occurs.
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://cli.sentry.dev/commands/local/)
  // spotlight: __DEV__,
});

const Stack = createNativeStackNavigator();

console.log('Profile deep link:', Linking.createURL('profile'));

const linking = {
  prefixes: [Linking.createURL('/')],
  config : {
    screens: {
      Home: '',
      Profile: 'profile'
    }
  }
}

export default Sentry.wrap(function App() {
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
});
