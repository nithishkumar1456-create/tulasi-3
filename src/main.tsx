import "./index.css";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ConditionsSpotlightSection } from "./components/ui/conditions-spotlight.tsx";
import { WhenHelpSection } from "./components/ui/when-help-section.tsx";
import { OpdStepStackSection } from "./components/ui/opd-step-stack.tsx";
import { NavigationBar } from "./components/ui/navigation-bar.tsx";
import { ReviewsMarquee } from "./components/ui/reviews-marquee.tsx";
import { TulasiFaqSection } from "./components/ui/faq3.tsx";
import { TulasiFooter } from "./components/ui/tulasi-footer.tsx";

const navNode = document.getElementById("topbar-nav-root");
if (navNode) {
  createRoot(navNode).render(<NavigationBar />);
}

const mountNode =
  document.getElementById("crowd-hero-root") ?? document.getElementById("root");

if (mountNode) {
  createRoot(mountNode).render(<App />);
}

const conditionsNode = document.getElementById("conditions");
if (conditionsNode) {
  createRoot(conditionsNode).render(<ConditionsSpotlightSection />);
}

const whenHelpNode = document.getElementById("when-help");
if (whenHelpNode) {
  createRoot(whenHelpNode).render(<WhenHelpSection />);
}

const opdStepsNode = document.getElementById("opd-steps-root");
if (opdStepsNode) {
  createRoot(opdStepsNode).render(<OpdStepStackSection />);
}

const reviewsNode = document.getElementById("reviews-marquee-root");
if (reviewsNode) {
  createRoot(reviewsNode).render(<ReviewsMarquee />);
}

const faqNode = document.getElementById("faq-root");
if (faqNode) {
  createRoot(faqNode).render(<TulasiFaqSection />);
}

const footerNode = document.getElementById("site-footer-root");
if (footerNode) {
  createRoot(footerNode).render(<TulasiFooter />);
}

