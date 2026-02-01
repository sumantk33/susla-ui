
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyA2jP6PshvSVhLoNtMCrdMs-3R9UI_G7qE",
    authDomain: "susla-web.firebaseapp.com",
    projectId: "susla-web",
    storageBucket: "susla-web.firebasestorage.app",
    messagingSenderId: "258363902491",
    appId: "1:258363902491:web:0273fc2e7be5219dc6c6be",
    measurementId: "G-F36B3R58Z9"
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Analytics should NOT break SSR, tests, or dev
export const initAnalytics = async () => {
    if (!import.meta.env.PROD) return null;

    const supported = await isSupported();
    if (!supported) return null;

    return getAnalytics(app);
};
