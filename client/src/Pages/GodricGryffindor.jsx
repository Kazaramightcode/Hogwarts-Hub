import Navbar from "../components/Navbar";
import godric from "../assets/Godric.jpg";
import gryffindor from "../assets/Gbadge.jpg";
import { useNavigate } from "react-router-dom";

function GodricGryffindor() {
  const navigate = useNavigate();

  return (

    
    <div>

      <Navbar />

      <div
      className="founder-layout"
      style={{
      background: "rgba(156, 18, 18, 0.56)",
      border: "8px solid silver"
             }}
      >
        
      <h1>Godric Gryffindor 🦁</h1>

      <img
        src={godric}
        alt="Godric Gryffindor"
        width="250"
      />

      <br />
      <br />

      <img
        src={gryffindor}
        alt="Gryffindor House"
        width="120"
      />

      <h2>Founder of Gryffindor House</h2>

      <p>
        Godric Gryffindor was one of the four founders of
        Hogwarts School of Witchcraft and Wizardry. He was
        renowned for his bravery, courage and exceptional
        magical ability.
      </p>

      <p>
        Gryffindor believed that students should be selected
        based on their courage and determination rather than
        their background or family status.
      </p>

      <p>
        His famous sword, the Sword of Gryffindor, became one
        of the most legendary magical artifacts in history.
      </p>

      <h2>Explore Other Founders 🏰</h2>




    </div>

    </div>

  );

}

export default GodricGryffindor;