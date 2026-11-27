import Navbar from "../components/Navbar";

import harry from "../assets/harry.jpg";

function Profile() {

  return (

    <div className="page">

      <Navbar />

      <h1>My Profile 👤</h1>

      <img
        src={harry}
        alt="Harry Potter"
        width="200"
      />

      <h2>Harry Potter ⚡</h2>

      <p>🦁 House: Gryffindor</p>

      <p>📚 Year: 5th Year</p>

      <p>
        🪄 Wand: 11" Holly,
        Phoenix Feather Core
      </p>

      <p>
        🦌 Patronus: Stag
      </p>

      <h3>About Me</h3>

      <p>
        The chosen one.
        Seeker for Gryffindor House and a member of
        Dumbledore's Army. Known for surviving encounters
        with dark wizards, breaking school rules for the
        greater good, and occasionally saving Hogwarts.
      </p>

    </div>

  );

}

export default Profile;