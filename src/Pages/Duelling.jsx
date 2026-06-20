import { useState } from "react";
import Navbar from "../components/Navbar";
import Post from "../components/Post";

function Duelling() {

  const [posts, setPosts] = useState([

    {
      author: "Professor Flitwick",
      community: "The Duelling Club",
      content: "A drill will be performed by Professor Snape and Professor Lupin in the dungeons at 2pm"
    },
    
    {
      author: "Draco Malfoy",
      community: "The Duelling Club",
      content: "How is Potter even allowed I performed serpentsortia and this man started speaking Parstletongue?!?!"
    },

    {
      author: "Hermione Granger",
      community: "The Duelling Club",
      content: "Parkinson you really need to know you cant use punches in this club or you'll keep ending up in detention."
    }

  ]);

  const [newPost, setNewPost] = useState("");
  
  function addPost()
  {

  if (newPost !== "") {

    const postObject = {

      author: "Harry Potter",
      community: "The Duelling Club",
      content: newPost

    };

    setPosts([postObject, ...posts]);

    setNewPost("");

  }

}

  return (

    <div>

      <Navbar />

      <h1>The Duelling Club</h1>

      <h2>Create a Post</h2>

     <input
       type="text"
       placeholder="About The Duelling Club"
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

export default Duelling;