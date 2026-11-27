import Navbar from "../components/Navbar";

import lake1 from "../assets/lake1.jpg";
import lake2 from "../assets/lake2.jpg";
import lake3 from "../assets/lake3.jpg";

function BlackLake() {

  return (

    <>

      <Navbar />

      <div className="grounds-background">

        <div className="ground-page">

          <div className="ground-text">

            <h1>The Black Lake 🌊</h1>

            <p>
              Stretching along the shores of Hogwarts Castle,
              the Black Lake is one of the most beautiful and
              mysterious locations on the school grounds.
              Its calm waters reflect the castle towers by day
              and the stars above by night.
            </p>

            <p>
              Beneath its peaceful surface lies an entire
              magical ecosystem filled with extraordinary
              creatures and hidden secrets known only to a
              handful of witches and wizards.
            </p>

            <p>
              Every first-year student experiences the lake
              during their first journey to Hogwarts, crossing
              its waters by boat before arriving at the
              Boathouse beneath the castle.
            </p>

            <h2>Magical Creatures 🐙</h2>

            <ul>

              <li>Giant Squid</li>

              <li>Merpeople</li>

              <li>Grindylows</li>

              <li>Magical Fish Species</li>

            </ul>

            <h2>Fun Facts ✨</h2>

            <ul>

              <li>First-year students cross the lake by boat.</li>

              <li>The Giant Squid is known for being friendly.</li>

              <li>A merpeople village exists beneath the water.</li>

              <li>The Triwizard Tournament's Second Task took place here.</li>

            </ul>

            <h2>Importance to Hogwarts 📚</h2>

            <p>
              The Black Lake is more than a scenic landmark.
              It is part of Hogwarts' history, traditions,
              and magical ecosystem, making it one of the
              most iconic places surrounding the castle.
            </p>

          </div>

          <div className="ground-gallery">

            <img
              src={lake1}
              alt="Black Lake"
            />

            <img
              src={lake2}
              alt="Black Lake"
            />

            <img
              src={lake3}
              alt="Black Lake"
            />

          </div>

        </div>

      </div>

    </>

  );

}

export default BlackLake;