import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            welcome: 'Welcome to Focus Bear!',
            message: 'Have a productive day!',
            selectLanguage: 'Select your language',
        },
    },
    si: {
        translation: {
            welcome: 'Focus Bear වෙත සාදරයෙන් පිළිගනිමු!',
            message: 'ඵලදායී දිනයක් වේවා!',
            selectLanguage: 'ඔබේ භාෂාව තෝරන්න',
        },
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;