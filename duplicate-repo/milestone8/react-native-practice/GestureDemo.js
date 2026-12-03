import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { GestureDetector, usePanGesture, useLongPressGesture } from "react-native-gesture-handler";
import Animated, { useSharedValue, useAnimatedStyle, withSpring} from "react-native-reanimated";

function GestureDemo() {
    const translationX = useSharedValue(0);
    const [message, setMessage] = useState('Long Press');

    // Horizontal swipe gesture
    const pan = usePanGesture({
        onUpdate: (event) => {
            translationX.value = event.translationX;
        },
        onDeactivate: () => {
            translationX.value = withSpring(0);
        }
    });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translationX.value }]
    }));

    // Long press gesture
    const longPress = useLongPressGesture({
        minDuration: 500,
        runOnJS: true,
        onActivate: () => {
            setMessage('Long press detected!');
        }
    });

    return (
        <View style={styles.container}>
            <GestureDetector gesture={pan}>
                <Animated.View style={[styles.box, animatedStyle]}>
                    <Text style={styles.text}>Swipe</Text>
                </Animated.View>
            </GestureDetector>

            <GestureDetector gesture={longPress}>
                <View style={styles.box}>
                    <Text style={styles.text}>{message}</Text>
                </View>
            </GestureDetector>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        margin: 20
    },
    box: {
        backgroundColor: '#ea580c',
        padding: 10,
        borderRadius: 10,
        margin: 30,
        width: 201,
        alignItems: 'center',
    },
    text: {
        color: 'white',
        fontSize: 18
    }
});

export default GestureDemo;