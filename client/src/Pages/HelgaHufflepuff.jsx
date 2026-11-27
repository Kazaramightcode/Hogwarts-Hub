import Navbar from "../components/Navbar";
import helga from "../assets/Helga.jpg";
import hufflepuff from "../assets/Hbadge.jpg";

function HelgaHufflepuff() {

  return (

    <div>

      <Navbar />

      <div
  className="founder-layout"
  style={{
    background: "rgba(90, 70, 0, 0.75)",
    border: "16px solid #FFD700"
  }}
>

      <h1>Helga Hufflepuff 🦡</h1>

      <img
        src={helga}
        alt="Helga Hufflepuff"
        width="250"
      />

      <br />
      <br />

      <img
        src={hufflepuff}
        alt="Hufflepuff House"
        width="120"
      />

      <h2>Founder of Hufflepuff House</h2>

      <p>
        Helga Hufflepuff was one of the four founders of
        Hogwarts School of Witchcraft and Wizardry. She was
        known for her kindness, patience, fairness, and
        dedication to her students.
      </p>

      <p>
        Unlike some of the other founders, Helga believed that
        every young witch and wizard deserved the opportunity
        to learn magic, regardless of their background or
        natural talent.
      </p>

      <p>
        The values of loyalty, hard work, honesty, and
        perseverance became the foundation of Hufflepuff House.
        These qualities continue to define its students today.
      </p>

      <p>
        Helga was also renowned for her skill in food-related
        magic and helped establish many of the traditions that
        make Hogwarts feel like a home to its students.
      </p>

    </div>

    </div>

  );

}

export default HelgaHufflepuff;