import { useState } from "react";
import SCINTILLATE_SOUND_OF_YOUTH from "./assets/SCINTILLATE-SOUND-OF-YOUTH.jpg";
import PASSAGES from "./assets/PASSAGES.jpg";
import VIA_ROMANA from "./assets/VIA-ROMANA.jpg";
import APERITIFS from "./assets/APERITIFS.jpg";
import MISTY_NIGHTS from "./assets/MISTY-NIGHTS.jpg";
import FABLES from "./assets/FABLES.jpg";
import ODYSSEY from "./assets/ODYSSEY.jpg";
import BALIK_TANAW from "./assets/BALIK-TANAW.jpg";
import NEW_BEGINNINGS from "./assets/NEW-BEGINNINGS.jpg";
import HERSTORY from "./assets/HERSTORY.jpg";
import CADENZA from "./assets/CADENZA.jpg";
import HALIGI from "./assets/HALIGI.jpg";
import LEGATO from "./assets/LEGATO.jpg";
import SWEET_LIKE_CHERRY from "./assets/SWEET-LIKE-CHERRY.jpg";
import SINAG from "./assets/SINAG.jpg";
import LIWANAG from "./assets/LIWANAG_MECOSONO.jpg";
import "./App.css";

function FlipCard({ image, alt, children }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);
  return (
    <div
      className={`flip-card ${flipped ? "flipped" : ""}`}
      onClick={toggle}
      onKeyDown={(e) => e.key === "Enter" && toggle()}
      role="button"
      tabIndex={0}
    >
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img src={image} alt={alt} />
        </div>
        <div className="flip-card-back">{children}</div>
      </div>
    </div>
  );
}

function App() {
  const collections = [
    { title: "SCINTILLATE SOUND OF YOUTH", image: SCINTILLATE_SOUND_OF_YOUTH },
    { title: "PASSAGES", image: PASSAGES },
    { title: "VIA ROMANA", image: VIA_ROMANA },
    { title: "APERITIFS", image: APERITIFS },
    { title: "MISTY NIGHTS", image: MISTY_NIGHTS },
    { title: "FABLES", image: FABLES },
    { title: "ODYSSEY", image: ODYSSEY },
    { title: "BALIK TANAW", image: BALIK_TANAW },
    { title: "NEW BEGINNINGS", image: NEW_BEGINNINGS },
    {
      title: "HERSTORY",
      image: HERSTORY,
      description: [
        "Throughout history, women have fought to be heard—and now, their voices take center stage.",
        "From timeless classics to modern anthems, Herstory takes you on a journey through the powerful stories of women in music.",
        "A MECOSONO production in celebration of Women's Month.",
      ],
    },
    { title: "CADENZA", image: CADENZA },
    { title: "HALIGI", image: HALIGI },
    { title: "LEGATO", image: LEGATO },
    { title: "SWEET LIKE CHERRY", image: SWEET_LIKE_CHERRY },
    { title: "SINAG", image: SINAG },
    { title: "LIWANAG", image: LIWANAG },
  ];

  return (
    <main className="app">
      <div className="collection-grid">
        {collections.map(({ title, image, description }) => (
          <FlipCard key={title} image={image} alt={title}>
            <h2>{title}</h2>
            {description
              ? description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
              : null}
          </FlipCard>
        ))}
      </div>
    </main>
  );
}

export default App;