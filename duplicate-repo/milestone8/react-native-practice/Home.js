import { createElement } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Home Page</Text>
            <Text style={{fontSize: 24, margin: 10}}>Welcome to Focus Bear!</Text>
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
        fontSize: 36,
        color: '#ea580c'
    }
});

export default Home;