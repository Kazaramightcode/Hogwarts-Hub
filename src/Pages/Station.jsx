import Navbar from "../components/Navbar";

import station1 from "../assets/station1.jpg";
import station2 from "../assets/station2.jpg";
import { useNavigate } from "react-router-dom";

function HogsmeadeStation() {
  const navigate = useNavigate();

return (
  <>


  <Navbar />

  <div className="grounds-background">
  <div className="ground-page">

    <div className="ground-text">

      <h1>Hogsmeade Station 🚂</h1>

      <p>
        Hogsmeade Station serves as the magical gateway to
        Hogwarts School of Witchcraft and Wizardry.
        Every September, students arrive aboard the
        Hogwarts Express after departing from Platform
        Nine and Three-Quarters in London.
      </p>

      <p>
        For many young witches and wizards, this station
        marks the beginning of their Hogwarts adventure.
        The excitement of stepping onto the platform,
        seeing the mountains surrounding the castle,
        and preparing for the journey ahead becomes a
        treasured memory for every student.
      </p>

      <h2>The Journey to Hogwarts 🏰</h2>

      <p>
        First-year students travel across the Black Lake
        in enchanted boats, providing them with their
        very first breathtaking view of Hogwarts Castle.
        Older students continue their journey using the
        famous Thestral-drawn carriages.
      </p>

      <h2>Fun Facts ✨</h2>

      <ul>

        <li>The Hogwarts Express arrives here every year.</li>

        <li>First-years travel by boat to the castle.</li>

        <li>Older students ride Thestral carriages.</li>

        <li>The station lies near Hogsmeade Village.</li>

      </ul>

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
        src={station1}
        alt="Hogsmeade Station"
      />

      <img
        src={station2}
        alt="Hogsmeade Station"
      />

    </div>

  </div>

</div>

</>

);

}

export default HogsmeadeStation;
