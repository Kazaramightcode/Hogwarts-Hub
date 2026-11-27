import { useState } from "react";
import Navbar from "../components/Navbar";
import Post from "../components/Post";

function Hogsmeade() {

  const [posts, setPosts] = useState([

    {
      author: "Fred Weasley",
      community: "Hogsmeade",
      content:"Weasley's Wizard Wheezes to open a booth in Zonko's during te weird sisters concert.Do come! Discounts available for those who use our products to do mischief"
    },
    
    {
      author: "Miss Puddifoot",
      community: "Hogsmeade",
      content: "20% Discount for couples coming weekend and 50% on a double date. Spread your love within our shop."
    },

    {
      author: "Honeydukes",
      community: "Hogsmeade",
      content: "New shipment of Acid Pops and Fizzing Whizzbees just arrived!"
    }

  ]);

  const [newPost, setNewPost] = useState("");
  
  function addPost()
  {

  if (newPost !== "") {

    const postObject = {

      author: "Harry Potter",
      community: "Hogsmeade",
      content: newPost

    };

    setPosts([postObject, ...posts]);

    setNewPost("");

  }

}

  return (

    <div>

      <Navbar />

      <h1>Hogsmeade 🍺</h1>

      <h2>Create a Post</h2>

     <input
       type="text"
       placeholder="Any Upcoming News?"
       value={newPost}
       onChange={(e) => setNewPost(e.target.value)}
     />

     <button onClick={addPost}>
       Post
     </button>

     <br />
     <br />

      {
        posts.map((post, index) => (

          <Post
            key={index}
            author={post.author}
            community={post.community}
            content={post.content}
          />

        ))
      }

    </div>

  );

}

export default Hogsmeade;