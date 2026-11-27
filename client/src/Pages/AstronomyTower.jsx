import Navbar from "../components/Navbar";

import tower1 from "../assets/astro1.jpg";
import tower2 from "../assets/astro2.jpg";
import tower3 from "../assets/astro3.jpg";
import { useNavigate } from "react-router-dom";

function AstronomyTower() {
  const navigate = useNavigate();

  return (

    <>

      <Navbar />

      <div className="grounds-background">

        <div className="ground-page">

          <div className="ground-text">

            <h1>Astronomy Tower 🔭</h1>

            <p>
              Rising above every other structure at Hogwarts,
              the Astronomy Tower is the tallest tower in the
              castle and one of its most iconic landmarks.
              From its summit, students can see the Black Lake,
              the Forbidden Forest, the surrounding mountains,
              and miles of the Scottish countryside.
            </p>

            <p>
              The tower serves as the location for Astronomy
              lessons, where students gather under the night sky
              to study stars, planets, constellations, and other
              celestial wonders through magical telescopes.
            </p>

            <p>
              Because of its height and peaceful atmosphere,
              the Astronomy Tower is often associated with
              reflection, discovery, and the pursuit of knowledge.
              Few places in Hogwarts offer such a breathtaking
              view of the magical world.
            </p>

            <h2>What Students Learn Here 🌌</h2>

            <ul>

              <li>Constellations</li>

              <li>Planetary Movements</li>

              <li>Moon Phases</li>

              <li>Magical Astronomy</li>

              <li>Celestial Navigation</li>

            </ul>

            <h2>Fun Facts ✨</h2>

            <ul>

              <li>It is the tallest tower in Hogwarts Castle.</li>

              <li>Astronomy classes usually take place at night.</li>

              <li>Students observe the heavens using telescopes.</li>

              <li>The tower offers spectacular views of the castle grounds.</li>

              <li>Several important historical events occurred here.</li>

            </ul>

            <h2>The View Above Hogwarts 🌙</h2>

            <p>
              Whether covered in snow, illuminated by moonlight,
              or surrounded by the stars, the Astronomy Tower
              remains one of the most beautiful places within
              Hogwarts. It symbolizes curiosity, learning, and
              the endless mysteries of the universe.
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
              src={tower1}
              alt="Astronomy Tower"
            />

            <img
              src={tower2}
              alt="Astronomy Tower"
            />

            <img
              src={tower3}
              alt="Astronomy Tower"
            />

          </div>

        </div>

      </div>

    </>

  );

}

export default AstronomyTower;