import Navbar from "../components/Navbar";

import greathall1 from "../assets/hall.jpg";
import greathall2 from "../assets/hall2.jpg";
import greathall3 from "../assets/hall3.jpg";
import { useNavigate } from "react-router-dom";

function GreatHall() {
  const navigate = useNavigate();

  return (

    <>

      <Navbar />

      <div className="grounds-background">

        <div className="ground-page">

          <div className="ground-text">

            <h1>The Great Hall 🍽️</h1>

            <p>
              The Great Hall is the heart of Hogwarts School of
              Witchcraft and Wizardry. Every day, students and
              professors gather here to share meals, celebrate
              achievements, and participate in some of the most
              memorable traditions of magical education.
            </p>

            <p>
              Four magnificent house tables stretch across the
              hall, representing Gryffindor, Hufflepuff,
              Ravenclaw, and Slytherin. At the front sits the
              High Table, where professors and the Headmaster
              oversee Hogwarts life.
            </p>

            <p>
              Above the hall is one of Hogwarts' most famous
              magical wonders: an enchanted ceiling that mirrors
              the sky outside. Students may dine beneath
              sparkling stars, drifting clouds, falling snow,
              or bright sunshine without ever leaving the castle.
            </p>

            <h2>Major Hogwarts Events 🎉</h2>

            <ul>

              <li>The Sorting Ceremony</li>

              <li>Halloween Feast</li>

              <li>Christmas Feast</li>

              <li>House Cup Celebrations</li>

              <li>School Announcements</li>

            </ul>

            <h2>Fun Facts ✨</h2>

            <ul>

              <li>The enchanted ceiling reflects the real sky outside.</li>

              <li>The Sorting Hat ceremony takes place here every year.</li>

              <li>Hundreds of students dine here daily.</li>

              <li>The hall receives magical decorations during holidays.</li>

              <li>Many of Hogwarts' most famous moments happened here.</li>

            </ul>

            <h2>Importance to Hogwarts 📚</h2>

            <p>
              More than any other room in the castle, the Great
              Hall represents unity. Students from all four
              houses come together here every day, making it
              one of the most important and beloved locations
              in Hogwarts history.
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
              src={greathall1}
              alt="The Great Hall"
            />

            <img
              src={greathall2}
              alt="The Great Hall"
            />

            <img
              src={greathall3}
              alt="The Great Hall"
            />

          </div>

        </div>

      </div>

    </>

  );

}

export default GreatHall;