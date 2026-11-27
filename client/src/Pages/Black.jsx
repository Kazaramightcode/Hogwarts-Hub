import Navbar from "../components/Navbar";
import phineas from "../assets/Black.jpg";

function PhineasBlack() {

  return (

    <div>

      <Navbar />

      <h1>Phineas Nigellus Black 🎩</h1>

      <img
        src={phineas}
        alt="Phineas Nigellus Black"
        width="250"
      />

      <h2>Headmaster of Hogwarts</h2>

      <h3>Years as Headmaster</h3>

      <p>
        Approximately 1860s – 1925
      </p>

      <h3>About</h3>

      <p>
        Phineas Nigellus Black served as Headmaster of Hogwarts
        School of Witchcraft and Wizardry during the late
        nineteenth and early twentieth centuries. He was a
        member of the ancient and noble House of Black.
      </p>

      <p>
        Known for his sharp wit and strict personality,
        Phineas often expressed strong opinions and was not
        particularly popular among students. Despite this,
        he was a highly capable wizard and administrator.
      </p>

      <p>
        His portrait was later placed in the Headmaster's
        Office at Hogwarts, where it continued to advise
        future Headmasters and Headmistresses long after
        his death.
      </p>

      <p>
        Through his connection to the Black family, Phineas
        remains an important figure in both Hogwarts history
        and wizarding society.
      </p>

      <h3>Notable Achievements ⭐</h3>

      <ul>

        <li>Served as Headmaster during the late 1800s</li>

        <li>Member of the prestigious Black family</li>

        <li>Portrait remained active in the Headmaster's Office</li>

        <li>Contributed to Hogwarts administration for decades</li>

      </ul>

    </div>

  );

}

export default PhineasBlack;