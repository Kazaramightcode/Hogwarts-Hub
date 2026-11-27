import { useNavigate } from "react-router-dom";
import hogwartsLogo from "../assets/Hogwartsbadge.jpg";

function Navbar() {

  const navigate = useNavigate();

  return (

    <div className="navbar">

      <div className="navbar-header">

        <img
          src={hogwartsLogo}
          alt="Hogwarts Logo"
          className="navbar-logo"
        />

        <h1 className="navbar-title">
          Hogwarts School of Witchcraft and Wizardry
        </h1>

      </div>

      <div className="navbar-links">

        <button onClick={() => navigate("/home")}>
          Home
        </button>

        <button onClick={() => navigate("/communities")}>
          Communities
        </button>

        <button onClick={() => navigate("/events")}>
          Events
        </button>

        <button onClick={() => navigate("/profile")}>
          Profile
        </button>

        <button onClick={() => navigate("/")}>
          Logout
        </button>

      </div>

    </div>

  );

}

export default Navbar;