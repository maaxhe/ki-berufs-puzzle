import Image from "next/image";
import schulkueche from "./schulkueche.webp";
import "./HeroZeichnung.css";

/** Die Schulküche von der Startseite: ein Roboterarm rührt, geschnitten wird von Hand. Dieselbe Zeichnung wie auf coxilab.de. */
export default function HeroZeichnung() {
  return <Image src={schulkueche} alt="" unoptimized priority className="hero-zeichnung" />;
}
