import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

function LanguageDemo() {

    const { t, i18n } = useTranslation();

    // Retrieve the saved language preference
    useEffect(() => {
        async function loadLanguage() {
            try {
                const savedLanguage = await AsyncStorage.getItem('language');

                if (savedLanguage) {
                    await i18n.changeLanguage(savedLanguage);
                }
            } catch (error) {
                console.error('Failed to load language:', error);
            }
        }

        loadLanguage();
    }, [i18n]);

    // Change and save the selected language
    async function changeLanguage(language) {
        try {
            await i18n.changeLanguage(language);
            await AsyncStorage.setItem('language', language);
        } catch (error) {
            console.error('Failed to change language:', error);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>{t('welcome')}</Text>
            <Text>{t('message')}</Text>
            <Text>{t('selectLanguage')}</Text>
            <Button mode="contained" style={styles.button} onPress={() => changeLanguage('en')}>English</Button>
            <Button mode="contained" style={styles.button} onPress={() => changeLanguage('si')}>සිංහල</Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: 10,
        margin: 20,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#ea580c',
        borderRadius: 20,
    },
});

export default LanguageDemo;