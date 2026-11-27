import Navbar from "../components/Navbar";

import boat1 from "../assets/boat1.jpg";
import boat2 from "../assets/boat2.jpg";
import boat3 from "../assets/boat3.jpg";
import { useNavigate } from "react-router-dom";

function Boathouse() {
  const navigate = useNavigate();

  return (

    <>

      <Navbar />

      <div className="grounds-background">

        <div className="ground-page">

          <div className="ground-text">

            <h1>The Boathouse 🛶</h1>

            <p>
              Nestled along the shores of the Black Lake,
              the Boathouse serves as the gateway to Hogwarts
              for every first-year student. It is here that
              young witches and wizards take their first steps
              onto Hogwarts grounds and begin their magical
              journey.
            </p>

            <p>
              After arriving at Hogsmeade Station aboard the
              Hogwarts Express, first-years travel across the
              Black Lake in enchanted boats. As they glide
              across the water, Hogwarts Castle rises before
              them in one of the most breathtaking sights in
              the wizarding world.
            </p>

            <p>
              Hidden beneath the castle cliffs, the Boathouse
              welcomes generations of students and has remained
              part of Hogwarts tradition for centuries.
            </p>

            <h2>Life at Hogwarts Begins Here ✨</h2>

            <p>
              For many students, the Boathouse marks their
              first true experience of magic beyond their homes.
              It is the place where excitement, wonder, and
              anticipation come together before the Sorting
              Ceremony in the Great Hall.
            </p>

            <h2>Fun Facts 🌊</h2>

            <ul>

              <li>Every first-year arrives here by boat.</li>

              <li>The Boathouse sits on the edge of the Black Lake.</li>

              <li>Students get their first full view of Hogwarts from here.</li>

              <li>The tradition dates back to the founding of Hogwarts.</li>

            </ul>

            <h2>Importance to Hogwarts 📚</h2>

            <p>
              More than just a dock, the Boathouse symbolizes
              the beginning of magical education. Every Hogwarts
              student remembers their first journey across the
              lake and the moment they arrived beneath the
              towering castle.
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
              src={boat1}
              alt="Boathouse"
            />

            <img
              src={boat2}
              alt="Boathouse"
            />

            <img
              src={boat3}
              alt="Boathouse"
            />

          </div>

        </div>

      </div>

    </>

  );

}

export default Boathouse;