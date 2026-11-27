import Navbar from "../components/Navbar";

import greenhouse1 from "../assets/Patch1.jpg";
import greenhouse2 from "../assets/patch2.jpg";
import greenhouse3 from "../assets/patch3.jpg";
import { useNavigate } from "react-router-dom";

function Greenhouses() {
  const navigate = useNavigate();

  return (

    <div className="grounds-background">
      <Navbar />

      <div className="ground-page">

        <div className="ground-text">

          <h1>The Hogwarts Greenhouses 🌿</h1>

          <p>
            The Hogwarts Greenhouses are located on the school
            grounds and serve as the primary home of Herbology
            education. Within these enchanted structures,
            students discover magical plants, rare herbs,
            dangerous fungi, and extraordinary botanical
            species from across the wizarding world.
          </p>

          <p>
            Under the guidance of Hogwarts professors,
            students learn how magical plants grow, survive,
            and interact with magic. Many of these plants
            later become essential ingredients in potions,
            healing remedies, and magical research.
          </p>

          <p>
            Some greenhouses contain harmless flowers and
            useful herbs, while others hold plants so
            dangerous that protective equipment and strict
            supervision are required.
          </p>

          <h2>Magical Plants 🌱</h2>

          <ul>

            <li>Mandrakes</li>

            <li>Venomous Tentacula</li>

            <li>Flutterby Bush</li>

            <li>Devil's Snare</li>

          </ul>

          <h2>Fun Facts ✨</h2>

          <ul>

            <li>Professor Sprout taught Herbology here.</li>

            <li>Mandrakes helped restore petrified students.</li>

            <li>Some plants require dragon-hide gloves.</li>

            <li>Rare magical species are cultivated here.</li>

          </ul>

          <h2>Importance to Hogwarts 📚</h2>

          <p>
            The Greenhouses are essential to Hogwarts life.
            They provide practical magical education while
            supplying ingredients for potions, healing, and
            countless magical experiments conducted throughout
            the school.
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
            src={greenhouse1}
            alt="Greenhouse"
          />

          <img
            src={greenhouse2}
            alt="Greenhouse"
          />

          <img
            src={greenhouse3}
            alt="Greenhouse"
          />

        </div>

      </div>

    </div>

  );

}

export default Greenhouses;