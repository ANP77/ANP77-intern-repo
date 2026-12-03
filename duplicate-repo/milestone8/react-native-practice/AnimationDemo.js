import { useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Button } from 'react-native-paper';

function AnimationDemo() {
    const opacity = useRef(new Animated.Value(0)).current;

    function fadeIn() {
        opacity.setValue(0);

        Animated.timing(opacity, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true
        }).start();
    }

    return (
        <View style={styles.container}>
            <Animated.View style={{ opacity: opacity }}>
                <Text style={styles.text}>Hello Focus Bear!</Text>
            </Animated.View>

            <Button
                mode="contained"
                buttonColor="#ea580c"
                textColor='white'
                onPress={fadeIn}
            >
                Fade In
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: 20
    },
    text: {
        fontSize: 24,
        color: '#ea580c'
    }
});

export default AnimationDemo;