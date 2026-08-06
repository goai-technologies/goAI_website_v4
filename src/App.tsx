import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { LoadingScreen } from "./components/LoadingScreen";
import { APP_ON_DEMAND_PATH } from "./lib/navigation";
import { AppOnDemandPage } from "./pages/AppOnDemandPage";
import { HomePage } from "./pages/HomePage";

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path={APP_ON_DEMAND_PATH} element={<AppOnDemandPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const skipLoading =
    typeof window !== "undefined" &&
    (new URLSearchParams(window.location.search).has("e2e") ||
      import.meta.env.VITE_E2E === "true");

  const [appReady, setAppReady] = useState(skipLoading);
  const handleLoadingComplete = useCallback(() => setAppReady(true), []);

  return (
    <>
      {!appReady && <LoadingScreen onComplete={handleLoadingComplete} />}
      <div className={appReady ? undefined : "overflow-hidden"}>
        {appReady && <AppRoutes />}
      </div>
    </>
  );
}
