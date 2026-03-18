import { useState } from "react";
import { users } from "../data/users";

function Login({ role, goToDashboard }) {

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = () => {

    const user = users.find(
      u => u.username === username &&
           u.password === password &&
           u.role === role
    );

    if(user){
      goToDashboard();
    } else {
      alert("Invalid Login");
    }

  };

  return (
    <div className="center">

      <h2>{role} Login</h2>

      <input
        placeholder="Username"
        onChange={(e)=>setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

    </div>
  );
}

export default Login;