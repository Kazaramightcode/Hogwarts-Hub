import { useState } from "react";
import Navbar from "../components/Navbar";
import Post from "../components/Post";

function Quidditch() {

  const [posts, setPosts] = useState([

    {
      author: "Oliver Wood",
      community: "Quidditch Society",
      content: "Practice begins at 6 PM 🧹"
    },
    
    {
      author: "Madam Hooch",
      community: "Quidditch Society",
      content: "Broom inspection before the finals ⚡"
    },

    {
      author: "Madam Hooch",
      community: "Quidditch Society",
      content: "Slytherin vs Gryffindor finals this Friday ⚡"
    }

  ]);

  const [newPost, setNewPost] = useState("");
  
  function addPost()
  {

  if (newPost !== "") {

    const postObject = {

      author: "Harry Potter",
      community: "Quidditch Society",
      content: newPost

    };

    setPosts([postObject, ...posts]);

    setNewPost("");

  }

}

  return (

    <div>

      <Navbar />

      <h1>Quidditch Society 🏆</h1>

      <h2>Create a Post</h2>

     <input
       type="text"
       placeholder="What's happening in Quidditch?"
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

export default Quidditch;