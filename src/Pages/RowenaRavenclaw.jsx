import Navbar from "../components/Navbar";
import rowena from "../assets/Rowena.jpg";
import ravenclaw from "../assets/Rbadge.jpg";

function RowenaRavenclaw() {

  return (

    <div>

      <Navbar />

      <div
       className="founder-layout"
       style={{
       background: "rgba(0,30,90,0.75)",
       border: "16px solid silver"
           }}
      >

      <h1>Rowena Ravenclaw 🦅</h1>

      <img
        src={rowena}
        alt="Rowena Ravenclaw"
        width="250"
      />

      <br />
      <br />

      <img
        src={ravenclaw}
        alt="Ravenclaw House"
        width="120"
      />

      <h2>Founder of Ravenclaw House</h2>

      <p>
        Rowena Ravenclaw was one of the four founders of
        Hogwarts School of Witchcraft and Wizardry. She was
        celebrated for her extraordinary intelligence, wisdom,
        and creativity.
      </p>

      <p>
        She believed that students should be chosen for their
        eagerness to learn and their intellectual curiosity.
        These values became the foundation of Ravenclaw House.
      </p>

      <p>
        Rowena is also known for creating the legendary
        Ravenclaw Diadem, an enchanted crown said to enhance
        the wisdom of its wearer.
      </p>

      <p>
        Her legacy continues through the generations of
        Ravenclaw students who value knowledge, innovation,
        and learning above all else.
      </p>

    </div>

    </div>

  );

}

export default RowenaRavenclaw;