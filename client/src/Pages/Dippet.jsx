import Navbar from "../components/Navbar";
import armando from "../assets/dippet.jpg";

function ArmandoDippet() {

  return (

    <div>

      <Navbar />

      <h1>Armando Dippet 🎓</h1>

      <img
        src={armando}
        alt="Armando Dippet"
        width="250"
      />

      <h2>Headmaster of Hogwarts</h2>

      <h3>Years as Headmaster</h3>

      <p>
        Approximately 1940 – 1971
      </p>

      <h3>About</h3>

      <p>
        Professor Armando Dippet served as Headmaster of
        Hogwarts School of Witchcraft and Wizardry before
        Albus Dumbledore. He led the school through a period
        of significant change and oversaw the education of
        many famous witches and wizards.
      </p>

      <p>
        During his tenure, Hogwarts educated students such as
        Tom Riddle, later known as Lord Voldemort, as well as
        Rubeus Hagrid and many other influential members of
        the wizarding world.
      </p>

      <p>
        Dippet was known for maintaining order within the
        school and ensuring that Hogwarts continued to provide
        magical education during uncertain times.
      </p>

      <p>
        One of the most notable events during his leadership
        was the first opening of the Chamber of Secrets, an
        incident that greatly concerned both students and staff.
      </p>

      <h3>Notable Achievements ⭐</h3>

      <ul>

        <li>Served as Headmaster for several decades</li>

        <li>Oversaw Hogwarts during Tom Riddle's student years</li>

        <li>Led the school during the Chamber of Secrets crisis</li>

        <li>Helped maintain Hogwarts through challenging times</li>

      </ul>

    </div>

  );

}

export default ArmandoDippet;