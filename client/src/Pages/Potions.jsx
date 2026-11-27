import { useState } from "react";
import Navbar from "../components/Navbar";
import Post from "../components/Post";

function Potions() {

  const [posts, setPosts] = useState([

    {
      author: "Professor Snape",
      community: "Potions Class",
      content:"Class cancelled due to Quidditch Practice but Double potions for a week after the official match."
    },
    
    {
      author: "Harry Potter",
      community: "Potions Class",
      content: "What is the point of this community if you can't cuss Snape out? Also I just somehow lost house points for literally BREATHING!!"
    },

    {
      author: "Hermione Granger",
      community: "Potions Class",
      content: "The draught of the Living Dead to be performed this Friday. Also Gryffindors be prepared to lose points regardless of whether you perform it or not."
    }

  ]);

  const [newPost, setNewPost] = useState("");
  
  function addPost()
  {

  if (newPost !== "") {

    const postObject = {

      author: "Harry Potter",
      community: "Potions Class",
      content: newPost

    };

    setPosts([postObject, ...posts]);

    setNewPost("");

  }

}

  return (

    <div>

      <Navbar />

      <h1>Potions Class</h1>

      <h2>Create a Post</h2>

     <input
       type="text"
       placeholder="Ask Snape to Spare us T-T"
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

export default Potions;