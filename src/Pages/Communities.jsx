import { useNavigate } from "react-router-dom";

function Communities() {

  const navigate = useNavigate();

  const communities = [

  {
    name: "Quidditch Society",
    route: "/quidditch"
  },

  {
    name: "S.P.E.W Society for Promotion of Elfish Welfare",
    route: "/spew"
  },

  {
    name: "The Duelling Club",
    route: "/duelling"
  },

  {
    name: "Potions Class",
    route: "/potions"
  },

  {
    name: "Hogsmeade",
    route: "/hogsmeade"
  }

];

  return (

    <div>

      <h1>Communities 🏰</h1>

    {
       communities.map((community, index) => (

       <button
       key={index}
       onClick={() => navigate(community.route)}
       >

      {community.name}

       </button>

      ))
    }   

    </div>

  );

}

export default Communities;