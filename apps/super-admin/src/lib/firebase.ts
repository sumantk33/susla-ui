import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyAMsvgtuxhyvttVQiOblcrNaOK0iQ-5kTI",
    authDomain: "susla-web.firebaseapp.com",
    projectId: "susla-web",
    storageBucket: "susla-web.firebasestorage.app",
    messagingSenderId: "258363902491",
    appId: "1:258363902491:web:30d17f9525ba8429c6c6be",
    measurementId: "G-6QKWW4WQDQ"
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Analytics should NOT break SSR, tests, or dev
export const initAnalytics = async () => {
    if (!import.meta.env.PROD) return null;

    const supported = await isSupported();
    if (!supported) return null;

    return getAnalytics(app);
};
