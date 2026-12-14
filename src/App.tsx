import { useEffect } from "react";
import { ColdEmailCrowdHero } from "@/components/ui/cold-email-crowd-hero";

declare global {
  interface Window {
    TULASI_APPLY_CONFIG?: () => void;
  }
}

export default function App() {
  useEffect(() => {
    window.TULASI_APPLY_CONFIG?.();
  }, []);

  return <ColdEmailCrowdHero />;
}
