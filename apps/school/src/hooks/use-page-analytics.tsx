import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getAnalytics, logEvent } from "firebase/analytics";
import { app } from "../lib/firebase";

const usePageAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (!import.meta.env.PROD) return;

    const analytics = getAnalytics(app);
    logEvent(analytics, "page_view", {
      page_path: location.pathname,
    });
  }, [location.pathname]);
};

export { usePageAnalytics };
