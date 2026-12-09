import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Button } from 'react-native-paper';
import GestureDemo from './GestureDemo';
// import AnimationDemo from './AnimationDemo';
// import PerformanceDemo from './PerformanceDemo';
import ApiDemo from './ApiDemo';
import LoggingDemo from './LoggingDemo';
import LanguageDemo from './LanguageDemo';

function Home({navigation}) {
    const {width} = useWindowDimensions();
    const isLargeScreen = width >= 600;

    return (
        <View style={styles.container}>
            <Text style={[styles.heading, {fontSize: isLargeScreen? 56 : 36}]}>Home Page</Text>
            <Text style={{fontSize: isLargeScreen? 48 : 24, margin: 10}}>Welcome to Focus Bear!</Text>
            <Button buttonColor='#ea580c' textColor='white' mode="contained" onPress={() => navigation.navigate('Profile')}>Start</Button>
            <GestureDemo />
            {/* <AnimationDemo /> */}
            {/* <PerformanceDemo /> */}
            <ApiDemo />
            {/* <LoggingDemo /> */}
            <LanguageDemo />
            <StatusBar style="auto" />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    heading: {
        color: '#ea580c'
    }
});

export default Home;