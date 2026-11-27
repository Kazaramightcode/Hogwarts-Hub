import hall3 from "../assets/hall3.jpg";
import lake3 from "../assets/lake3.jpg";
import astro2 from "../assets/astro2.jpg";
import pitch3 from "../assets/pitch3.jpg";
import patch3 from "../assets/patch3.jpg";
import boat1 from "../assets/boat1.jpg";
import castle3 from "../assets/castle3.jpg";
import station2 from "../assets/station2.jpg";
import Navbar from "../components/Navbar";
import dumbledore from "../assets/dumbledore.jpg";
import mcgonagall from "../assets/mcgonagall.jpg";
import dippet from "../assets/dippet.jpg";
import phineas from "../assets/Black.jpg";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const headmasters = [

  {
    name: "Albus Dumbledore",
    image: dumbledore,
    route: "/dumbledore"
  },

  {
    name: "Minerva McGonagall",
    image: mcgonagall,
    route: "/mcgonagall"
  },

  {
    name: "Armando Dippet",
    image: dippet,
    route: "/dippet"
  },

  {
    name: "Phineas Nigellus Black",
    image: phineas,
    route: "/phineas"
  }

];

function Home() {

  const [currentHeadmaster, setCurrentHeadmaster] = useState(0);
  useEffect(() => {

  const interval = setInterval(() => {

    setCurrentHeadmaster((prev) =>
      (prev + 1) % headmasters.length
    );

  }, 2500);

  return () => clearInterval(interval);

}, []);

  const navigate = useNavigate();

const grounds = [

  {
    name: "Hogwarts BrowserRouter, Castle",
    image: castle3,
    route:"/castle"
  },

  {
    name: "Great Hall",
    image: hall3,
    route: "/great-hall"
  },

  {
    name: "Black Lake",
    image: lake3,
    route: "/lake"
  },

  {
    name: "Astronomy Tower",
    image: astro2,
    route: "/tower"
  },

  {
    name: "Greenhouses",
    image: patch3,
    route: "/green"
  },

  {
    name: "Quidditch Pitch",
    image: pitch3,
    route: "/pitch"
  },

  {
    name: "Boathouse",
    image: boat1,
    route: "/boat"
  },

  {
    name: "Hogsmeade Station",
    image: station2,
    route: "/station"
  }

];

const [currentGround, setCurrentGround] = useState(0);

useEffect(() => {

  const interval = setInterval(() => {

    setCurrentGround((prev) =>
      (prev + 1) % grounds.length
    );

  }, 2000);

  return () => clearInterval(interval);

}, []);
  
  return (
  <>
    <Navbar />
    <div className="page">


      <h1>
        Welcome to Hogwarts School of Witchcraft <br />
        and Wizardry 🏰
      </h1>

    <div
      className="grounds-slider"
      onClick={() =>
      navigate(grounds[currentGround].route)
              }
    >

      <img
       src={grounds[currentGround].image}
       alt={grounds[currentGround].name}
      />

      <h3>
       {grounds[currentGround].name}
      </h3>

      <p>
        Click to Explore
      </p>

    </div>

      <p>
        Hogwarts School of Witchcraft and Wizardry is one of the most
        prestigious magical institutions in the wizarding world.
        Founded over a thousand years ago, Hogwarts has educated
        generations of witches and wizards and remains a symbol of
        magical excellence.
      </p>

      <div className="section-card">

      <h2>History of Hogwarts 📜</h2>

      <p>
        Hogwarts was founded by four of the greatest witches and
        wizards of their age:
        <span onClick={() => navigate("/gryffindor-founder")}
          style={{
          color: "red",
          cursor: "pointer",
          textDecoration: "underline"
          }}
        >
          {" "}Godric Gryffindor
        </span>,
        <span onClick={() => navigate("/hufflepuff-founder")}
          style={{
          color: "gold",
          cursor: "pointer",
          textDecoration: "underline"
        }}>
          {" "}Helga Hufflepuff
        </span>,
        <span onClick={() => navigate("/ravenclaw-founder")}
          style={{
          color: "blue",
          cursor: "pointer",
          textDecoration: "underline"
        }}>
          {" "}Rowena Ravenclaw
        </span>,
        and
        <span onClick={() => navigate("/slytherin-founder")}
          style={{
          color: "green",
          cursor: "pointer",
          textDecoration: "underline"
        }}>
          {" "}Salazar Slytherin
        </span>.
        Together they established a school where young witches and
        wizards could learn magic safely and develop their talents.
      </p>

      <p>
        Over the centuries, Hogwarts has survived countless challenges,
        including wizarding wars, dark magic, and legendary magical
        creatures. Despite these challenges, it remains one of the
        most respected schools in the magical world.
      </p>
      </div>


      <div className="section-card">
      <h2>Subjects Offered 📚</h2>

      <ul>

        <li>Charms</li>

        <li>Potions</li>

        <li>Transfiguration</li>

        <li>Herbology</li>

        <li>Defence Against the Dark Arts</li>

        <li>Astronomy</li>

        <li>Care of Magical Creatures</li>

      </ul>
      </div>

      <div className="section-card">

      <div className="section-card">

  <h2>Famous Headmasters 🧙</h2>

  <div
    className="headmaster-slider"
    onClick={() =>
      navigate(headmasters[currentHeadmaster].route)
    }
  >

    <img
      src={headmasters[currentHeadmaster].image}
      alt={headmasters[currentHeadmaster].name}
    />

    <h3>
      {headmasters[currentHeadmaster].name}
    </h3>

    <p>Click to Explore</p>

  </div>

</div>
</div>

      <div className="section-card">
      <h2>The Four Houses 🏠</h2>

      <h3>🦁 Gryffindor</h3>

      <p>
        Founded by Godric Gryffindor, this house values bravery,
        courage, determination, and chivalry. Many famous witches
        and wizards have come from Gryffindor House.
      </p>

      <h3>🦅 Ravenclaw</h3>

      <p>
        Founded by Rowena Ravenclaw, this house values intelligence,
        creativity, curiosity, and wisdom. Ravenclaw students are
        known for their love of learning and innovation.
      </p>

      <h3>🦡 Hufflepuff</h3>

      <p>
        Founded by Helga Hufflepuff, this house values loyalty,
        patience, dedication, and hard work. Hufflepuffs are known
        for their kindness and strong sense of fairness.
      </p>

      <h3>🐍 Slytherin</h3>

      <p>
        Founded by Salazar Slytherin, this house values ambition,
        leadership, resourcefulness, and determination. Many
        influential witches and wizards have emerged from Slytherin.
      </p>
      </div>

    </div>

    </>

  );

}

export default Home;