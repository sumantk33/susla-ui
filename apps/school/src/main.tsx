import { createRoot } from "react-dom/client";
import "@core/ui/styles";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import { initAnalytics } from "./lib/firebase";

initAnalytics();

createRoot(document.getElementById("root")!).render(
    <RouterProvider router={router} />
);
