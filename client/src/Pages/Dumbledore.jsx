import Navbar from "../components/Navbar";
import dumbledore from "../assets/dumbledore.jpg";
import bghd from "../assets/bghd.jpg";

function Dumbledore() {

  return (

  <>
      <Navbar />

<div
  className="headmaster"
  style={{
  backgroundImage: `url(${bghd})`
}}
>

      <h1>Albus Dumbledore 🧙‍♂️</h1>

      <img
        src={dumbledore}
        alt="Albus Dumbledore"
        width="250"
      />

      <h2>Headmaster of Hogwarts</h2>

      <h3>Years as Headmaster</h3>

      <p>
        Approximately 1971 – 1997
      </p>

      <h3>About</h3>

      <p>
        Albus Percival Wulfric Brian Dumbledore is widely
        regarded as one of the greatest wizards in magical
        history. He served as Headmaster of Hogwarts School
        of Witchcraft and Wizardry for many years and guided
        generations of young witches and wizards.
      </p>

      <p>
        Before becoming Headmaster, Dumbledore was a highly
        respected professor of Transfiguration. His wisdom,
        compassion, and leadership made him one of the most
        beloved figures in the wizarding world.
      </p>

      <p>
        Dumbledore was famous for defeating the dark wizard
        Gellert Grindelwald in 1945, a duel considered one
        of the greatest magical battles ever fought.
      </p>

      <p>
        During the rise of Lord Voldemort, Dumbledore played
        a crucial role in protecting Hogwarts and supporting
        the Order of the Phoenix in the fight against dark
        forces.
      </p>

      <h3>Notable Achievements ⭐</h3>

      <ul>

        <li>Defeated Gellert Grindelwald in 1945</li>

        <li>Discovered the twelve uses of dragon's blood</li>

        <li>Leader of the Order of the Phoenix</li>

        <li>One of the most powerful wizards of all time</li>

      </ul>

    </div>

    </>

  );

}

export default Dumbledore;