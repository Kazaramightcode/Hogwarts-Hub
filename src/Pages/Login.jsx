import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin() 
  {
  console.log(email);
  console.log(password);
  if (email === "" || password === "") 
    {
        alert("Please fill all fields");
    }
  else 
    {
        navigate("/home");
    }
  }

  return (
    <div>
      <h1>Login</h1>

      <input
         type="email"
         placeholder="Enter email"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />

      <input 
        type="password" 
        placeholder="Enter password" 
        value={password}
        onChange={(e)=> setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleLogin}>
        Login
      </button>
      
      <p>Email: {email}</p>
      <p>Password: {password}</p>
    </div>
  );
}

export default Login;