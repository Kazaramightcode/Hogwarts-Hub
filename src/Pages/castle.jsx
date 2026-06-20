import Navbar from "../components/Navbar";

import castle1 from "../assets/castle1.jpg";
import castle2 from "../assets/castle2.jpg";
import castle3 from "../assets/castle3.jpg";
import { useNavigate } from "react-router-dom";

function HogwartsCastle() {
  const navigate = useNavigate();

  return (

    <>

      <Navbar />

      <div className="grounds-background">

        <div className="ground-page">

          <div className="ground-text">

            <h1>Hogwarts Castle 🏰</h1>

            <p>
              Standing proudly above the Black Lake,
              Hogwarts Castle is one of the most famous
              magical landmarks in the wizarding world.
              For over a thousand years, it has served as
              the home of Hogwarts School of Witchcraft
              and Wizardry, educating generations of
              witches and wizards.
            </p>

            <p>
              Hidden from Muggles through powerful magic,
              the castle appears as an ancient and
              mysterious fortress filled with secrets,
              enchantments, and centuries of history.
              Its towers, courtyards, bridges, and
              stone walls have witnessed countless
              adventures throughout Hogwarts history.
            </p>

            <p>
              Within the castle lie moving staircases,
              magical portraits, enchanted suits of
              armour, secret passageways, hidden chambers,
              and classrooms where students master the
              art of magic.
            </p>

            <h2>Famous Locations 📍</h2>

            <ul>

              <li>The Great Hall</li>

              <li>The Headmaster's Office</li>

              <li>The Room of Requirement</li>

              <li>The Astronomy Tower</li>

              <li>The Hogwarts Library</li>

            </ul>

            <h2>Fun Facts ✨</h2>

            <ul>

              <li>Built by the four Hogwarts founders.</li>

              <li>Protected by powerful magical enchantments.</li>

              <li>Contains hundreds of moving staircases.</li>

              <li>Many corridors and rooms shift magically.</li>

              <li>The castle cannot be plotted on Muggle maps.</li>

            </ul>

            <h2>The Heart of Hogwarts 📚</h2>

            <p>
              More than just a school, Hogwarts Castle
              represents the spirit of magical education.
              It is a place of friendship, adventure,
              discovery, and tradition. Every witch and
              wizard who studies here leaves with memories
              tied forever to its ancient walls.
            </p>
            <h2>Explore Other Hogwarts Grounds 🏰</h2>

<ul className="grounds-links">

  <li>
    <span onClick={() => navigate("/castle")}>
      Hogwarts Castle
    </span>
  </li>

  <li>
    <span onClick={() => navigate("/great-hall")}>
      Great Hall
    </span>
  </li>

  <li>
    <span onClick={() => navigate("/lake")}>
      Black Lake
    </span>
  </li>

  <li>
    <span onClick={() => navigate("/tower")}>
      Astronomy Tower
    </span>
  </li>

  <li>
    <span onClick={() => navigate("/green")}>
      Greenhouses
    </span>
  </li>

  <li>
    <span onClick={() => navigate("/pitch")}>
      Quidditch Pitch
    </span>
  </li>

  <li>
    <span onClick={() => navigate("/boat")}>
      Boathouse
    </span>
  </li>

  <li>
    <span onClick={() => navigate("/station")}>
      Hogsmeade Station
    </span>
  </li>

</ul>

          </div>

          <div className="ground-gallery">

            <img
              src={castle1}
              alt="Hogwarts Castle"
            />

            <img
              src={castle2}
              alt="Hogwarts Castle"
            />

            <img
              src={castle3}
              alt="Hogwarts Castle"
            />

          </div>

        </div>

      </div>

    </>

  );

}

export default HogwartsCastle;