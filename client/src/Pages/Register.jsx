import { useNavigate } from "react-router-dom";
import { useState } from "react";
function Register()
{
    const[name, setName] = useState("");
    const[email, setEmail]= useState("");
    const[password, setPassword]= useState("");
    const navigate = useNavigate();

    function handleregister() 
  {
    console.log(name);
    console.log(email);
    console.log(password);
    if (name === "" || email === "" || password === "") 
      {
        alert("Please fill all fields");
      }
    else 
      {
        navigate("/");
      }
  }

  return (
    <div>
        <h1>REGISTER</h1>

        <input 
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e)=> setName(e.target.value)}
        />
        <br/>
        <br/>

        <input 
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e)=> setEmail(e.target.value)}
        />

        <br/>
        <br/>
        <input 
          type="password" 
          placeholder="Enter password" 
          value={password}
          onChange={(e)=> setPassword(e.target.value)}
        />

        <button onClick= {handleregister}>
          Register
        </button>

    </div>
  )
}

export default Register;