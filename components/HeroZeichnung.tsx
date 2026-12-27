import { zeichne } from "./papier/feder";
import Papier from "./papier/Papier";
import { titelbild } from "./papier/titelbild";
import "./HeroZeichnung.css";

/** Schulküche: Die Köchin schneidet selbst, ein Roboterarm rührt um. */
export default function HeroZeichnung() {
  return (
    <Papier breite={400} hoehe={250} className="hero-zeichnung">
      <g dangerouslySetInnerHTML={{ __html: zeichne(titelbild, 11) }} />
    </Papier>
  );
}
