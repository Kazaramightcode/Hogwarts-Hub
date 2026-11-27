import Navbar from "../components/Navbar";
import mcgonagall from "../assets/mcgonagall.jpg";

function McGonagall() {

  return (

    <div>

      <Navbar />

      <h1>Minerva McGonagall 🦁</h1>

      <img
        src={mcgonagall}
        alt="Minerva McGonagall"
        width="250"
      />

      <h2>Headmistress of Hogwarts</h2>

      <h3>Years as Headmistress</h3>

      <p>
        1998 onwards
      </p>

      <h3>About</h3>

      <p>
        Professor Minerva McGonagall is one of the most respected
        witches in modern wizarding history. She served as Head
        of Gryffindor House and Professor of Transfiguration for
        many years before becoming Headmistress of Hogwarts.
      </p>

      <p>
        Known for her intelligence, discipline, and fairness,
        McGonagall earned the admiration of both students and
        staff. While strict, she cared deeply for her students
        and always stood up for what was right.
      </p>

      <p>
        During the Battle of Hogwarts, she played a leading role
        in defending the castle against Voldemort's forces and
        helped organize the resistance within the school.
      </p>

      <p>
        Following the Second Wizarding War, she became
        Headmistress and guided Hogwarts into a new era of peace
        and recovery.
      </p>

      <h3>Notable Achievements ⭐</h3>

      <ul>

        <li>Head of Gryffindor House</li>

        <li>Professor of Transfiguration</li>

        <li>Hero of the Battle of Hogwarts</li>

        <li>Headmistress of Hogwarts after the war</li>

      </ul>

    </div>

  );

}

export default McGonagall;