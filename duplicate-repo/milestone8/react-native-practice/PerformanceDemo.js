import { useState, useMemo, useCallback, memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

function expensiveCalculation(number) {
    console.log('Calculating...');

    let result = 0;

    for (let i = 0; i < 1000000; i++) {
        result += number;
    }

    return result;
}

const ChildComponent = memo(function ChildComponent({ onIncrement }) {
    console.log('Child component rendered');

    return (<Button style={styles.button} labelStyle={styles.buttonLabel} mode="contained" onPress={onIncrement}>Increment Number</Button>
    );
});

function PerformanceDemo() {
    const [number, setNumber] = useState(1);
    const [count, setCount] = useState(0);

    const result = useMemo(() => {
        return expensiveCalculation(number);
    }, [number]);

    const incrementNumber = useCallback(() => {
        setNumber(previous => previous + 1);
    }, []);

    return (
        <View style={styles.container}>
            <Text>Number: {number}</Text>
            <Text>Calculation Result: {result}</Text>
            <Text>Count: {count}</Text>

            <ChildComponent onIncrement={incrementNumber} />

            <Button style={styles.button} labelStyle={styles.buttonLabel} mode="contained" onPress={() => setCount(count + 1)}>Increment Count</Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: 10,
        margin: 50
    }, 
    buttonLabel: {
        color: 'white'
    }, 
    button: {
        backgroundColor: '#ea580c',
        borderRadius: 20
    }
});

export default PerformanceDemo;