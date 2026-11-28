import { HomePage } from "../2-pages/home";
import { getMockFeed } from "../5-entities/feed-item";
import { getPsychologists } from "../5-entities/psychologist";

/** Ulazna kompozicija (isti obrazac kao u referentnom projektu). Rute žive u /app. */
export function App() {
  return <HomePage feed={getMockFeed()} psychologists={getPsychologists()} />;
}

export default App;
