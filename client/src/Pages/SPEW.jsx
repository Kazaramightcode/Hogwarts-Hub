import { useState } from "react";
import Navbar from "../components/Navbar";
import Post from "../components/Post";

function Spew() {

  const [posts, setPosts] = useState([

    {
      author: "Hermione Granger",
      community: "SPEW",
      content: "Fund raising event at Hogs Head"
    },
    
    {
      author: "Draco Malfoy",
      community: "SPEW",
      content: "Do you guys think Granger actually believes she could make this scoiety mainstream?⚡"
    },

    {
      author: "Hermione Granger",
      community: "SPEW",
      content: "The enchanted Galleons have been distributed. The next meeting date will be communicated through them."
    }

  ]);

  const [newPost, setNewPost] = useState("");
  
  function addPost()
  {

  if (newPost !== "") {

    const postObject = {

      author: "Harry Potter",
      community: "SPEW",
      content: newPost

    };

    setPosts([postObject, ...posts]);

    setNewPost("");

  }

}

  return (

    <div>

      <Navbar />

      <h1>SPEW Society for promotion of Elfish Welfare </h1>

      <h2>Create a Post</h2>

     <input
       type="text"
       placeholder="What changes can be brought in SPEW?"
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

export default Spew;