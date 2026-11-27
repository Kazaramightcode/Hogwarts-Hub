import Navbar from "../components/Navbar";

import pitch1 from "../assets/pitch1.jpg";
import pitch2 from "../assets/pitch2.jpg";
import pitch3 from "../assets/pitch3.jpg";
import { useNavigate } from "react-router-dom";

function QuidditchPitch() {
  const navigate = useNavigate();

return (

<div className="grounds-background"> 

  <Navbar />

  <div className="ground-page">

    <div className="ground-text">

      <h1>The Quidditch Pitch 🧹</h1>

      <p>
        The Quidditch Pitch is the official sporting arena of
        Hogwarts School of Witchcraft and Wizardry. Throughout
        the school year, students gather here to compete,
        train, and cheer for their houses in one of the most
        beloved wizarding traditions.
      </p>

      <p>
        Surrounded by towering spectator stands and the
        iconic goal hoops, the pitch has witnessed countless
        memorable matches, dramatic victories, and legendary
        performances by Hogwarts students.
      </p>

      <p>
        Many famous Quidditch players began their careers
        here before going on to play professionally in the
        wizarding world.
      </p>

      <h2>Quidditch Positions 🏆</h2>

      <ul>
        <li>Seeker</li>
        <li>Chaser</li>
        <li>Beater</li>
        <li>Keeper</li>
      </ul>

      <h2>Fun Facts ✨</h2>

      <ul>
        <li>Each Hogwarts house has its own Quidditch team.</li>
        <li>Harry Potter became the youngest Seeker in a century.</li>
        <li>The Golden Snitch is worth 150 points.</li>
        <li>The Quidditch Cup is awarded every school year.</li>
      </ul>

      <h2>Importance to Hogwarts 📚</h2>

      <p>
        The Quidditch Pitch is more than just a sporting arena.
        It brings together students from every house, creating
        friendships, rivalries, and unforgettable memories that
        become part of Hogwarts history.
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
        src={pitch1}
        alt="Quidditch Pitch"
      />

      <img
        src={pitch2}
        alt="Quidditch Pitch"
      />

      <img
        src={pitch3}
        alt="Quidditch Pitch"
      />

    </div>

  </div>

  </div> 

);

}

export default QuidditchPitch;
