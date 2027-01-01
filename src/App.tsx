import { MotionConfig } from "framer-motion";
import { MotionConfig as MotionReactConfig } from "motion/react";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "sonner";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MotionReactConfig reducedMotion="user">
        <AppRoutes />
        <Toaster richColors position="top-right" />
      </MotionReactConfig>
    </MotionConfig>
  );
}

export default App;
