import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

function Profile({navigation}) {
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Profile Page</Text>
            <Button 
                buttonColor='#ea580c' 
                textColor='white' 
                mode="contained" 
                onPress={() => {
                    if (navigation.canGoBack()) {
                        navigation.goBack();
                    } else {
                        navigation.navigate('Home')
                    }
                }}
            >
                Back
            </Button>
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
        color: '#ea580c',
        marginBottom: 10
    }
});

export default Profile;