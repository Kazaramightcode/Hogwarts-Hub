import { useState } from "react";
function Post(props) 
{

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [likes, setLikes] = useState(0);

  function addComment() 
  {

  if (comment !== "") 
    {
      setComments([...comments, comment]);
      setComment("");

    }

  }
  
  return (

  <div>

    <h3>{props.community}</h3>
    <h4>{props.author}</h4>
    <p>{props.content}</p>

    <button onClick={() => setLikes(likes + 1)}>
      Like ❤️ {likes}
    </button>

    <br />
    <br />

    <input
      type="text"
      placeholder="Write a comment"
      value={comment}
      onChange={(e) => setComment(e.target.value)}
    />

    <button onClick={addComment}>
      Add Comment
    </button>

    <br />
    <br />

    {
      comments.map((c, index) => (

        <p key={index}>{c}</p>

      ))
    }

  </div>

  );

}
export default Post;