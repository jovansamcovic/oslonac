import { HomePage } from "../2-pages/home";
import { getMockGroupTopics } from "../5-entities/group-topic";
import { getPsychologists } from "../5-entities/psychologist";

/** Ulazna kompozicija (isti obrazac kao u referentnom projektu). Rute žive u /app. */
export function App() {
  return <HomePage psychologists={getPsychologists()} groups={getMockGroupTopics()} />;
}

export default App;
