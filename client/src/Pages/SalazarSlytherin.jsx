import Navbar from "../components/Navbar";
import salazar from "../assets/Salazar.jpg";
import slytherin from "../assets/Sbadge.jpg";

function SalazarSlytherin() {

  return (
    <>

      <Navbar />

      <div
      className="founder-layout"
      style={{
      background: "rgba(0, 70, 40, 0.75)",
      border: "16px solid silver"
             }}
      >


      <h1>Salazar Slytherin 🐍</h1>

      <img
        src={salazar}
        alt="Salazar Slytherin"
        width="250"
      />

      <br />
      <br />

      <img
        src={slytherin}
        alt="Slytherin House"
        width="120"
      />

      <h2>Founder of Slytherin House</h2>

      <p>
        Salazar Slytherin was one of the four founders of
        Hogwarts School of Witchcraft and Wizardry. He was
        renowned for his intelligence, magical skill, ambition,
        and leadership.
      </p>

      <p>
        He believed that students should possess ambition,
        determination, resourcefulness, and a strong desire
        for greatness. These values became the foundation of
        Slytherin House.
      </p>

      <p>
        Salazar was one of the few known wizards capable of
        speaking Parseltongue, the language of snakes. This
        rare ability became closely associated with his legacy.
      </p>

      <p>
        Although he helped establish Hogwarts, disagreements
        with the other founders eventually led him to leave
        the school. Before departing, he secretly created the
        Chamber of Secrets beneath Hogwarts Castle.
      </p>

      <p>
        Despite the controversies surrounding his beliefs,
        Salazar Slytherin remains one of the most influential
        figures in Hogwarts history and his house has produced
        many powerful witches and wizards.
      </p>

    </div>

    </>

  );

}

export default SalazarSlytherin;